const fs = require("fs");
const os = require("os");
const path = require("path");
const axios = require("axios");
const express = require("express");
const { chromium } = require("playwright");
const cors = require("cors");
const {
    extractWorkflowJsonFromPage,
    generateWorkflowJsonWithAI,
    saveWorkflowJson,
} = require("./workflowExporter");
require("dotenv").config({ path: path.join(__dirname, ".env"), override: true });

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    cors({
        origin: true,
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);

let browserContext = null;
let launchingPromise = null;
const progressStore = new Map();
const PROGRESS_DIR = path.join(os.tmpdir(), "auto_compare-progress");

function getProgressFilePath(jobId) {
    const safeId = String(jobId).replace(/[^a-zA-Z0-9_-]/g, "_");
    return path.join(PROGRESS_DIR, `${safeId}.json`);
}

function setProgress(jobId, percent, message, state = "running", extra = {}) {
    if (!jobId) return;
    const prev = progressStore.get(jobId);
    const rawClamped = Math.max(0, Math.min(100, Math.round(percent)));
    const clamped =
        state === "running" && prev?.state === "running"
            ? Math.max(prev.percent ?? 0, rawClamped)
            : rawClamped;
    const entry = {
        percent: clamped,
        message,
        state,
        pid: process.pid,
        ...extra,
        updatedAt: Date.now(),
    };
    progressStore.set(jobId, entry);
    try {
        fs.mkdirSync(PROGRESS_DIR, { recursive: true });
        fs.writeFileSync(getProgressFilePath(jobId), JSON.stringify(entry), "utf8");
    } catch {
        // Ignore temp file write errors
    }
    console.log(`[Progress ${clamped}%] ${message}`);
    if (state === "done" || state === "failed") {
        setTimeout(() => {
            progressStore.delete(jobId);
            fs.unlink(getProgressFilePath(jobId), () => { });
        }, 10 * 60 * 1000).unref?.();
    }
}

function getProgressEntry(jobId) {
    if (progressStore.has(jobId)) {
        return progressStore.get(jobId);
    }
    try {
        const raw = fs.readFileSync(getProgressFilePath(jobId), "utf8");
        const entry = JSON.parse(raw);
        if (entry.state === "running" && entry.pid && entry.pid !== process.pid) {
            return {
                ...entry,
                state: "failed",
                error: "Backend restarted while job was running. Please try again.",
            };
        }
        return entry;
    } catch {
        return null;
    }
}

async function getBrowserContext() {
    if (browserContext) return browserContext;

    if (!launchingPromise) {
        const profileDir = path.join(os.tmpdir(), "auto_compare-chrome-profile");

        launchingPromise = chromium
            .launchPersistentContext(profileDir, {
                channel: "chrome",
                headless: false,
                ignoreDefaultArgs: ["--enable-automation"],
                args: ["--disable-blink-features=AutomationControlled"],
            })
            .then((ctx) => {
                browserContext = ctx;
                ctx.on("close", () => {
                    browserContext = null;
                });
                return ctx;
            })
            .finally(() => {
                launchingPromise = null;
            });
    }

    return launchingPromise;
}

async function performLogin(page) {
    const form = page.locator("form.login-form");
    const isLoginVisible = await form
        .waitFor({ state: "visible", timeout: 5000 })
        .then(() => true)
        .catch(() => false);

    if (!isLoginVisible) {
        return; // Already logged in (or login form not present)
    }

    await form.locator('input[name="Username"]').fill("fct");
    await form.locator('input[name="Password"]').fill("Fct7220100@");
    await form.locator('input[name="remember"]').check();
    await form.getByRole("button", { name: "Login" }).click();
    await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => { });
}

const DEFAULT_LM_STUDIO_URL = "http://localhost:1235/v1";
const DEFAULT_LM_STUDIO_MODEL = "qwen2.5-coder-3b-instruct";

/** Fetch available models from LM Studio's OpenAI-compatible /v1/models endpoint. */
async function fetchLmStudioModels(baseURL = process.env.LM_STUDIO_BASE_URL || DEFAULT_LM_STUDIO_URL) {
    const res = await axios.get(`${baseURL.replace(/\/+$/, "")}/models`, { timeout: 5000 });
    return res.data?.data || [];
}

/** Resolve which chat model to use for the requested provider ("lmstudio", "groq", or "gemini"). */
async function createChatModel({ provider, model } = {}) {
    const selectedProvider = (provider || process.env.LLM_PROVIDER || "lmstudio").toLowerCase();

    if (selectedProvider === "gemini") {
        const { ChatGoogleGenerativeAI } = await import("@langchain/google-genai");
        return new ChatGoogleGenerativeAI({
            model: model || process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
            apiKey: process.env.GEMINI_API_KEY,
            temperature: 0,
        });
    }

    if (selectedProvider === "groq") {
        if (!process.env.GROQ_API_KEY) {
            throw new Error("GROQ_API_KEY is missing in backend/.env");
        }
        const { ChatGroq } = await import("@langchain/groq");
        const groqModel = model || process.env.GROQ_MODEL || "openai/gpt-oss-120b";
        const reasoningEffort = process.env.GROQ_REASONING_EFFORT || "medium";
        const temperature = process.env.GROQ_TEMPERATURE !== undefined ? Number(process.env.GROQ_TEMPERATURE) : 0;
        console.log(`Groq connected -> model: ${groqModel} (temperature: ${temperature}, reasoning_effort: ${reasoningEffort})`);
        return new ChatGroq({
            model: groqModel,
            apiKey: process.env.GROQ_API_KEY,
            temperature,
            maxTokens: 2048,
            topP: 1,
            reasoningEffort,
        });
    }

    if (selectedProvider === "cloudflare") {
        if (!process.env.CLOUDFLARE_ACCOUNT_ID || !process.env.CLOUDFLARE_API_TOKEN) {
            throw new Error("CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN is missing in backend/.env");
        }
        const { ChatOpenAI } = await import("@langchain/openai");
        const cfModel = model || process.env.CLOUDFLARE_MODEL || "@cf/qwen/qwen3-30b-a3b-fp8";
        const cfBaseUrl = `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/v1`;
        console.log(`Cloudflare Workers AI connected (${cfBaseUrl}) -> model: ${cfModel}`);
        return new ChatOpenAI({
            model: cfModel,
            apiKey: process.env.CLOUDFLARE_API_TOKEN,
            temperature: 0,
            configuration: { baseURL: cfBaseUrl },
        });
    }

    const { ChatOpenAI } = await import("@langchain/openai");
    const baseURL = (process.env.LM_STUDIO_BASE_URL || DEFAULT_LM_STUDIO_URL).replace(/\/+$/, "");
    let modelName = model || process.env.LM_STUDIO_MODEL || DEFAULT_LM_STUDIO_MODEL;

    if (!modelName) {
        const models = await fetchLmStudioModels(baseURL);
        const chatModels = models.filter((m) => !/embed/i.test(m.id));
        const chatModel = chatModels[0] || models[0];
        if (!chatModel?.id) {
            throw new Error(`No models found on LM Studio at ${baseURL}/models. Load a chat model in LM Studio or set LM_STUDIO_MODEL.`);
        }
        modelName = chatModel.id;
    }

    console.log(`LM Studio connected (${baseURL}) -> model: ${modelName}`);

    return new ChatOpenAI({
        model: modelName,
        apiKey: process.env.LM_STUDIO_API_KEY || "lm-studio",
        temperature: 0,
        configuration: { baseURL },
    });
}

async function waitAfterInteraction(page, networkTimeout = 2500, settleMs = 400) {
    await page.waitForLoadState("domcontentloaded", { timeout: 5000 }).catch(() => { });
    await page.waitForLoadState("networkidle", { timeout: networkTimeout }).catch(() => { });
    await page.waitForTimeout(settleMs);
}

async function resolvePageLocator(page, selectorOrText) {
    const isCss = /^[#.\[]|^(a|button|input|select|textarea|li|ul|div|span)\b/i.test(selectorOrText);
    if (isCss) {
        return page.locator(selectorOrText).first();
    }

    const sidebarTarget = await page.evaluate((text) => {
        const target = text.trim().toLowerCase().replace(/\s+/g, " ");
        const normalize = (a) => {
            const titleEl = a.querySelector(".title");
            return (titleEl ? titleEl.textContent : a.textContent).trim().toLowerCase().replace(/\s+/g, " ");
        };

        const allLinks = Array.from(document.querySelectorAll("#menu-highlighter a"));
        const exact = allLinks.find((a) => normalize(a) === target);
        const navLinks = allLinks.filter((a) => {
            const href = a.getAttribute("href");
            return href && href !== "#" && href !== "javascript:;";
        });
        const match = exact || navLinks.find((a) => normalize(a).includes(target));
        if (!match) return null;

        const href = match.getAttribute("href");
        if (href && href !== "#" && href !== "javascript:;") {
            return { selector: `#menu-highlighter a[href="${href}"]`, isToggle: false };
        }
        const topLis = Array.from(document.querySelectorAll("#menu-highlighter > li"));
        const liIdx = topLis.findIndex((li) => li.contains(match));
        return liIdx >= 0
            ? { selector: `#menu-highlighter > li:nth-child(${liIdx + 1}) > a`, isToggle: true }
            : null;
    }, selectorOrText);

    if (sidebarTarget?.selector) {
        return page.locator(sidebarTarget.selector).first();
    }

    const exactVisible = page.getByText(selectorOrText, { exact: true }).first();
    if (await exactVisible.isVisible().catch(() => false)) {
        return exactVisible;
    }

    return page.getByText(selectorOrText, { exact: false }).first();
}

async function clickPageTarget(page, selectorOrText) {
    const locator = await resolvePageLocator(page, selectorOrText);
    const meta = await locator.evaluate((el) => ({
        isInSubmenu: Boolean(el.closest("#menu-highlighter .sub-menu")),
        href: el.getAttribute("href") || "",
        isSidebarToggle: Boolean(el.closest("#menu-highlighter")) &&
            (!el.getAttribute("href") || el.getAttribute("href") === "#" || el.getAttribute("href") === "javascript:;"),
    })).catch(() => ({ isInSubmenu: false, href: "", isSidebarToggle: false }));

    if (meta.isSidebarToggle) {
        await locator.hover({ timeout: 3000 });
        await page.waitForTimeout(400);
        return { locator, activePage: page, hoveredToggle: true };
    }

    if (meta.isInSubmenu) {
        const parentToggle = locator.locator("xpath=ancestor::li[contains(@class,'nav-item')][last()]/a").first();
        await parentToggle.hover({ timeout: 2000 }).catch(() => { });
        await page.waitForTimeout(250);
    }

    const popupPromise = page.context().waitForEvent("page", { timeout: 1500 }).catch(() => null);
    await locator.click({ force: true, timeout: 4000 });
    const newTab = await popupPromise;
    const activePage = newTab || page;
    await waitAfterInteraction(activePage);
    return { locator, activePage, hoveredToggle: false };
}

async function buildAgentForPage(initialPage, modelOptions = {}, jobId = null) {
    const { AIMessage, HumanMessage, SystemMessage, ToolMessage } = await import("@langchain/core/messages");
    const { tool } = await import("@langchain/core/tools");
    const { z } = await import("zod");

    let page = initialPage;
    const exportState = { workflowJson: null, filePath: null };

    const selectDropdownOption = async (locator, { value, label }) => {
        if (value !== undefined && value !== null) {
            try {
                await locator.selectOption({ value: String(value) }, { timeout: 3000 });
                return;
            } catch {
                // Fallback to label match if LLM passed display text instead of option value
            }
        }
        await locator.selectOption({ label: String(label ?? value ?? "") }, { timeout: 3000 });
    };

    const getPageElementsTool = tool(
        async () => {
            return await page.evaluate(() => {
                const isDisplayVisible = (el) => {
                    let cur = el;
                    while (cur && cur.nodeType === 1) {
                        const style = window.getComputedStyle(cur);
                        if (style.display === "none") return false;
                        if (cur.classList.contains("modal") && !cur.classList.contains("in")) return false;
                        cur = cur.parentElement;
                    }
                    return true;
                };

                const uniqueSelectorFor = (el) => {
                    const tag = el.tagName.toLowerCase();
                    if (el.id && document.querySelectorAll(`#${CSS.escape(el.id)}`).length === 1) {
                        return `#${CSS.escape(el.id)}`;
                    }
                    if (el.name) {
                        if (el.type === "radio") {
                            return `input[name="${el.name}"][value="${el.value}"]`;
                        }
                        const byName = document.querySelectorAll(`[name="${CSS.escape(el.name)}"]`);
                        if (byName.length === 1) return `[name="${el.name}"]`;
                    }
                    const formParent = el.closest("form");
                    if (formParent?.id && el.name) {
                        return `#${formParent.id} ${tag}[name="${el.name}"]`;
                    }
                    return el.id ? `#${el.id}` : tag;
                };

                const getLabelText = (el) => {
                    if (el.id) {
                        const explicit = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
                        if (explicit && explicit.getAttribute("for") !== "form_control_1") {
                            const txt = explicit.textContent.replace(/\s+/g, " ").replace(/\*/g, "").trim();
                            if (txt) return txt;
                        }
                    }
                    const wrap = el.closest(".md-checkbox, .md-radio");
                    if (wrap) {
                        const lbl = wrap.querySelector("label");
                        if (lbl) return lbl.textContent.replace(/\s+/g, " ").trim();
                    }
                    const group = el.closest(".form-group, td, th");
                    if (group) {
                        const lbl = group.querySelector("label, .control-label");
                        if (lbl) return lbl.textContent.replace(/\s+/g, " ").replace(/\*/g, "").trim();
                    }
                    return el.getAttribute("placeholder") || el.name || el.id || "";
                };

                const getSectionTitle = (el) => {
                    const portlet = el.closest(".portlet");
                    const caption = portlet?.querySelector(".portlet-title .caption");
                    if (caption) return caption.textContent.replace(/\s+/g, " ").trim();
                    const fs = el.closest("fieldset");
                    const legend = fs?.querySelector("legend");
                    if (legend) return legend.textContent.replace(/\s+/g, " ").trim();
                    return undefined;
                };

                // 1. Sidebar menu (includes collapsed .title textContent & nested sub-menus)
                let sidebarMenu = Array.from(document.querySelectorAll("#menu-highlighter > li")).map((li, idx) => {
                    const toggle = li.querySelector(":scope > a");
                    const title = toggle?.querySelector(".title")?.textContent.trim()
                        || toggle?.textContent.replace(/\s+/g, " ").trim()
                        || "";
                    const href = toggle?.getAttribute("href") || undefined;
                    const subItems = Array.from(li.querySelectorAll(".sub-menu a")).map((a) => {
                        const aHref = a.getAttribute("href");
                        return {
                            text: a.textContent.replace(/\s+/g, " ").trim(),
                            href: aHref,
                            selector: aHref ? `#menu-highlighter a[href="${aHref}"]` : undefined,
                        };
                    });
                    return {
                        index: idx + 1,
                        menu: title,
                        href,
                        selector: href && href !== "#" && href !== "javascript:;"
                            ? `#menu-highlighter a[href="${href}"]`
                            : `#menu-highlighter > li:nth-child(${idx + 1}) > a`,
                        subItems: subItems.length ? subItems : undefined,
                    };
                }).filter((m) => m.menu);

                if (sidebarMenu.length === 0) {
                    sidebarMenu = Array.from(document.querySelectorAll("nav a, aside a, .sidebar a"))
                        .slice(0, 30)
                        .map((a) => ({
                            menu: a.textContent.replace(/\s+/g, " ").trim(),
                            href: a.getAttribute("href") || undefined,
                            selector: uniqueSelectorFor(a),
                        }))
                        .filter((m) => m.menu);
                }

                // 2. Visible action buttons/links outside sidebar
                const actionButtons = Array.from(
                    document.querySelectorAll("button, a.btn, input[type='button'], input[type='submit']")
                )
                    .filter((el) => !el.closest("#menu-highlighter") && isDisplayVisible(el))
                    .slice(0, 30)
                    .map((el) => ({
                        tag: el.tagName.toLowerCase(),
                        text: (el.innerText || el.value || "").replace(/\s+/g, " ").trim().slice(0, 50),
                        selector: uniqueSelectorFor(el),
                    }))
                    .filter((b) => b.text);

                // 3. All visible form controls across entire page (inside AND outside <form>)
                const fields = Array.from(document.querySelectorAll("input, select, textarea"))
                    .filter((el) => {
                        if (el.type === "hidden" || el.type === "button" || el.type === "submit") return false;
                        return isDisplayVisible(el);
                    })
                    .map((el) => {
                        const tag = el.tagName.toLowerCase();
                        const type = tag === "input" ? (el.type || "text").toLowerCase() : tag;
                        const entry = {
                            selector: uniqueSelectorFor(el),
                            type,
                            label: getLabelText(el).slice(0, 50),
                            section: getSectionTitle(el),
                        };
                        if (!el.closest("form")) entry.outsideForm = true;

                        if (el.readOnly) entry.readonly = true;
                        if (el.disabled) entry.disabled = true;
                        if (el.required || el.classList.contains("required")) entry.required = true;
                        if (el.classList.contains("date-picker")) entry.format = "MM/DD/YYYY";
                        if ((el.name || "").toLowerCase().includes("phone")) entry.format = "999-999-9999";

                        if (type === "checkbox" || type === "radio") {
                            entry.checked = el.checked;
                            entry.value = el.value;
                        } else if (tag === "select") {
                            const opts = Array.from(el.options)
                                .filter((o) => o.value !== "")
                                .map((o) => ({ value: o.value, text: o.text.trim() }));
                            if (el.value) entry.value = el.value;
                            entry.optionsCount = opts.length;
                            entry.options = opts.slice(0, 8);
                        } else if (el.value) {
                            entry.value = el.value;
                        }

                        return entry;
                    });

                const compactSidebar = fields.length > 10
                    ? sidebarMenu.map(({ menu, selector }) => ({ menu, selector }))
                    : sidebarMenu;

                return JSON.stringify({
                    url: window.location.href,
                    title: document.title,
                    sidebarMenu: compactSidebar,
                    actionButtons,
                    fieldCount: fields.length,
                    fields,
                });
            });
        },
        {
            name: "get_page_elements",
            description:
                "Current page ka URL, sidebarMenu (collapsed/submenu links samet), visible actionButtons, aur pure page ke editable fields (form ke andar aur bahar dono) dekhne ke liye. Har navigation ya cascading dropdown change ke baad call karein.",
            schema: z.object({}),
        }
    );

    const hoverTool = tool(
        async ({ selectorOrText }) => {
            try {
                const locator = await resolvePageLocator(page, selectorOrText);
                await locator.hover({ timeout: 3000 });
                await page.waitForTimeout(400);
                return `Hovered '${selectorOrText}' successfully`;
            } catch (e) {
                return `Hover failed for '${selectorOrText}': ${e.message.split("\n")[0]}`;
            }
        },
        {
            name: "hover_element",
            description:
                "Sidebar menu ya hover-dropdown par mouse hover karne ke liye (e.g. 'li.apps > a.nav-toggle' ya 'Applications').",
            schema: z.object({
                selectorOrText: z.string().describe("Element ka CSS selector ya text"),
            }),
        }
    );

    const clickTool = tool(
        async ({ selectorOrText }) => {
            if (selectorOrText.includes("...")) {
                return "Click failed: selector contains placeholder '...'. Pass exact visible/sidebar text (like 'Sign') or copy the full exact selector returned by get_page_elements.";
            }
            try {
                const { activePage, hoveredToggle } = await clickPageTarget(page, selectorOrText);
                page = activePage;
                if (hoveredToggle) {
                    return `Hovered sidebar menu '${selectorOrText}' to open its submenu | URL: ${page.url()}`;
                }
                return `Clicked '${selectorOrText}' | URL: ${page.url()}`;
            } catch (e) {
                return `Click failed for '${selectorOrText}': ${e.message.split("\n")[0]}`;
            }
        },
        {
            name: "click_element",
            description:
                "Sidebar link, submenu item (pass exact menu text like 'Sign' OR the exact full selector from get_page_elements), button, checkbox, ya radio par click karne ke liye.",
            schema: z.object({
                selectorOrText: z.string().describe("Button/link ka exact CSS selector ya menu text (e.g. 'Sign')"),
            }),
        }
    );

    const selectDropdownTool = tool(
        async ({ selector, value, label }) => {
            try {
                const locator = page.locator(selector).first();
                await selectDropdownOption(locator, { value, label });
                await waitAfterInteraction(page, 3500, 600);
                return `Selected '${value ?? label}' in ${selector}. Call get_page_elements to see any auto-filled or cascaded fields.`;
            } catch (e) {
                return `Select failed (${selector}): ${e.message.split("\n")[0]}`;
            }
        },
        {
            name: "select_dropdown",
            description:
                "Native <select> dropdown mein option choose karne ke liye (jaise #StrName, #MapBlockLotSelect, #StrNumber, #addChk, #LCSSelect). Cascading AJAX dropdowns load hone ka wait bhi karta hai.",
            schema: z.object({
                selector: z.string().describe("Select element ka CSS selector e.g. #StrName"),
                value: z.string().optional().describe("Option ka value attribute"),
                label: z.string().optional().describe("Option ka visible text"),
            }),
        }
    );

    const fillMultipleTool = tool(
        async ({ fields }) => {
            const results = [];
            for (const { selector, value } of fields) {
                try {
                    const locator = page.locator(selector).first();
                    const meta = await locator.evaluate((el) => ({
                        tag: el.tagName.toLowerCase(),
                        type: (el.type || "").toLowerCase(),
                        readOnly: Boolean(el.readOnly),
                        disabled: Boolean(el.disabled),
                        isDatePicker: el.classList.contains("date-picker"),
                    }));

                    if (meta.readOnly || meta.disabled) {
                        results.push(`Skipped readonly/disabled: ${selector}`);
                        continue;
                    }

                    if (meta.tag === "select") {
                        await selectDropdownOption(locator, { value });
                        await waitAfterInteraction(page, 2000, 300);
                    } else if (meta.type === "checkbox") {
                        const normalized = String(value).trim().toLowerCase();
                        const shouldCheck = !["false", "off", "0", "no", ""].includes(normalized);
                        if (shouldCheck) {
                            await locator.check({ force: true, timeout: 3000 });
                        } else {
                            await locator.uncheck({ force: true, timeout: 3000 });
                        }
                    } else if (meta.type === "radio") {
                        const targetRadio = value && !selector.includes("value=")
                            ? page.locator(`${selector}[value="${value}"]`).first()
                            : locator;
                        await targetRadio.check({ force: true, timeout: 3000 });
                    } else {
                        await locator.fill(String(value), { timeout: 3000 });
                        await locator.press("Tab").catch(() => { });
                        if (meta.isDatePicker) {
                            await locator.press("Escape").catch(() => { });
                        }
                    }
                    results.push(`OK: ${selector}`);
                } catch (e) {
                    results.push(`Failed (${selector}): ${e.message.split("\n")[0]}`);
                }
            }
            return results.join(" | ");
        },
        {
            name: "fill_multiple_inputs",
            description:
                "Ek saath multiple visible inputs, textareas, checkboxes, radios, ya selects fill karne ke liye. Checkboxes ke liye 'true'/'false' string dein; readonly fields automatically skip ho jati hain.",
            schema: z.object({
                fields: z.array(
                    z.object({
                        selector: z.string().describe("CSS selector from get_page_elements"),
                        value: z.string().describe("Realistic dummy value (phone: 999-999-9999, date: MM/DD/YYYY, checkbox: 'true'/'false')"),
                    })
                ),
            }),
        }
    );

    const model = await createChatModel(modelOptions);

    const exportWorkflowTool = tool(
        async ({ permitName, department, desiredPrompt }) => {
            const { workflowJson, meta } = await generateWorkflowJsonWithAI(page, model, {
                permitName,
                department,
                desiredPrompt,
                onProgress: ({ phase, completedChunks, totalChunks, label }) => {
                    const pct = phase === "backoffice"
                        ? 95
                        : 50 + Math.round((completedChunks / Math.max(1, totalChunks)) * 43);
                    setProgress(jobId, pct, label);
                },
            });
            const filePath = saveWorkflowJson(
                workflowJson,
                permitName || workflowJson.WorkflowDescription
            );
            exportState.workflowJson = workflowJson;
            exportState.filePath = filePath;
            setProgress(jobId, 96, "Workflow JSON saved, finishing...");
            return JSON.stringify({
                savedTo: filePath,
                sections: meta.sectionCount,
                fields: meta.fieldCount,
                generatedBy: meta.generatedBy,
                backOfficeIncluded: meta.backOfficeIncluded,
                workflowDescription: workflowJson.WorkflowDescription,
            });
        },
        {
            name: "export_workflow_json",
            description:
                "Current page ke HTML form ko AI se sample.json workflow structure mein convert karke exported_workflows folder mein save karne ke liye.",
            schema: z.object({
                permitName: z.string().optional().describe("Permit ya form ka naam e.g. Sign"),
                department: z.string().optional().describe("Department name e.g. Building"),
                desiredPrompt: z.string().optional().describe("Koi extra format ya structure instruction"),
            }),
        }
    );

    const tools = [getPageElementsTool, hoverTool, clickTool, selectDropdownTool, fillMultipleTool, exportWorkflowTool];
    const toolMap = Object.fromEntries(tools.map((t) => [t.name, t]));
    const supportsBindTools = typeof model.bindTools === "function";
    const llmWithTools = supportsBindTools ? model.bindTools(tools) : model;

    const toolArgsHint = supportsBindTools
        ? ""
        : [
            "Tool argument schemas (respond ONLY with JSON {\"name\":\"...\",\"arguments\":{...}} when calling a tool):",
            "- get_page_elements: {}",
            "- hover_element: {\"selectorOrText\": \"string\"}",
            "- click_element: {\"selectorOrText\": \"string\"}",
            "- select_dropdown: {\"selector\": \"string\", \"value\": \"string\", \"label\": \"string\"}",
            "- fill_multiple_inputs: {\"fields\": [{\"selector\": \"string\", \"value\": \"string\"}]}",
            "- export_workflow_json: {\"permitName\": \"string\", \"department\": \"string\", \"desiredPrompt\": \"string\"}",
        ].join("\n");

    const systemPrompt = [
        "You are a Playwright web-automation agent for the Pembroke/Sandwich PermitEyes portal (Metronic/Bootstrap UI).",
        "Available tools (use ONLY these exact names): get_page_elements, hover_element, click_element, select_dropdown, fill_multiple_inputs, export_workflow_json.",
        toolArgsHint,
        "1. Always start by calling get_page_elements first and wait for its output before clicking or filling anything.",
        "2. Call ONLY ONE tool per response. Never invent tool names (never call hover_sortText or similar) or abbreviate selectors.",
        "3. To open a sidebar submenu item (e.g. 'Other Sign', 'Sign', 'Wall Sign'), check sidebarMenu subItems from get_page_elements and call click_element directly with that exact submenu text (e.g. 'Other Sign') or its exact selector — do NOT click 'Applications' directly because it is a hover parent.",
        "4. On application forms, select cascading site dropdowns (#StrName then #MapBlockLotSelect then #StrNumber) using select_dropdown first, then call get_page_elements again to see auto-filled fields.",
        "5. Use fill_multiple_inputs in batches for text, number, textarea, checkbox ('true'/'false'), and radio fields. Skip readonly fields. Use '999-999-9999' for phone and 'MM/DD/YYYY' for dates.",
        "6. If the user asks to generate/create/export JSON in sample.json structure, navigate to the target form first and then call export_workflow_json.",
        "7. Do NOT click submit buttons (#submit_form or #submit_form1) unless explicitly instructed by the user.",
        "8. When calling a tool, emit native tool_calls OR a single JSON object with keys name and arguments.",
    ].filter(Boolean).join("\n");

    // Some local LM Studio models emit tool calls as plain JSON/XML text instead of OpenAI `tool_calls`.
    const extractTextToolCalls = (rawContent) => {
        const text = typeof rawContent === "string" ? rawContent : JSON.stringify(rawContent || "");
        const cleaned = text
            .replace(/<tools>[\s\S]*?<\/tools>/gi, "")
            .replace(/```(?:json|xml)?/gi, "")
            .replace(/```/g, "");

        const calls = [];
        for (let i = 0; i < cleaned.length; i++) {
            if (cleaned[i] !== "{") continue;
            let depth = 0;
            let inStr = false;
            let escaped = false;
            for (let j = i; j < cleaned.length; j++) {
                const ch = cleaned[j];
                if (escaped) {
                    escaped = false;
                } else if (ch === "\\") {
                    escaped = true;
                } else if (ch === '"') {
                    inStr = !inStr;
                } else if (!inStr) {
                    if (ch === "{") depth++;
                    else if (ch === "}" && --depth === 0) {
                        const snippet = cleaned.slice(i, j + 1);
                        try {
                            const obj = JSON.parse(snippet);
                            if (obj && typeof obj.name === "string" && toolMap[obj.name] && obj.type !== "function") {
                                calls.push({
                                    name: obj.name,
                                    args: obj.arguments ?? obj.parameters ?? {},
                                });
                            }
                            i = j;
                        } catch {
                            // Ignore non-JSON brace blocks so nested valid JSON (e.g. {{...}}) can still be found
                        }
                        break;
                    }
                }
            }
        }
        return calls;
    };

    const invokeToolSafely = async (toolName, rawArgs) => {
        const targetTool = toolMap[toolName];
        if (!targetTool) return `Unknown tool: ${toolName}`;

        const args = rawArgs && typeof rawArgs === "object" ? { ...rawArgs } : {};
        if (toolName === "fill_multiple_inputs" && Array.isArray(args.fields)) {
            args.fields = args.fields.map((item) => ({
                selector: String(item?.selector ?? ""),
                value: item?.value === undefined || item?.value === null ? "" : String(item.value),
            }));
        } else if (toolName === "select_dropdown") {
            if (args.value !== undefined && args.value !== null) args.value = String(args.value);
            if (args.label !== undefined && args.label !== null) args.label = String(args.label);
        }

        try {
            const output = await targetTool.invoke(args);
            return typeof output === "string" ? output : JSON.stringify(output);
        } catch (err) {
            return `Tool error (${toolName}): ${err.message}`;
        }
    };

    return {
        invoke: async ({ messages: inputMessages }, { recursionLimit = 30 } = {}) => {
            const rawPromptText = inputMessages.map((m) => (typeof m.content === "string" ? m.content : "")).join(" ");
            const userWantsSubmit = /\bsubmit\b/i.test(rawPromptText);
            const userWantsFill = /\b(fill|dummy)\b/i.test(rawPromptText);

            const history = [
                new SystemMessage(systemPrompt),
                ...inputMessages.map((m) =>
                    typeof m.content === "string" && m.role === "user" ? new HumanMessage(m.content) : m
                ),
            ];

            let lastCallSignature = "";
            let lastCallFailed = false;
            let lastElementsUrl = "";
            let exportedUrl = "";
            let toolUseRetries = 0;

            const invokeLlmWithRecovery = async () => {
                for (let retry = 0; retry < 3; retry++) {
                    try {
                        return await llmWithTools.invoke(history);
                    } catch (err) {
                        const errCode = err?.error?.error?.code || "";
                        const status = err?.status || err?.response?.status;
                        if (status === 429 && retry < 2) {
                            const waitMs = 15000;
                            const curPct = progressStore.get(jobId)?.percent ?? 35;
                            setProgress(jobId, curPct, "Rate limit hit; retrying in 15s...");
                            await new Promise((r) => setTimeout(r, waitMs));
                            continue;
                        }
                        if ((errCode === "tool_use_failed" || /tool_use_failed/i.test(err.message)) && toolUseRetries < 3) {
                            toolUseRetries++;
                            console.warn(`[Agent] Recovering from tool_use_failed (${toolUseRetries}/3):`, err?.error?.error?.message || err.message);
                            history.push(
                                new HumanMessage(
                                    `Tool call failed validation (${err?.error?.error?.message || "invalid tool name"}). Use ONLY one of these exact tool names: ${Object.keys(toolMap).join(", ")}. Try again.`
                                )
                            );
                            return null;
                        }
                        throw err;
                    }
                }
                return null;
            };

            for (let step = 1; step <= recursionLimit; step++) {
                const stepPct = 35 + Math.min(55, Math.round(((step - 1) / 8) * 55));
                setProgress(jobId, stepPct, `Agent step ${step}: thinking...`);
                const response = await invokeLlmWithRecovery();
                if (!response) continue;

                if (Array.isArray(response.tool_calls) && response.tool_calls.length > 0) {
                    history.push(response);
                    for (const tc of response.tool_calls) {
                        if (tc.name === "click_element" && /submit_form/i.test(String(tc.args?.selectorOrText || "")) && !userWantsSubmit) {
                            history.push(
                                new ToolMessage({
                                    tool_call_id: tc.id || `call_${step}_${tc.name}`,
                                    name: tc.name,
                                    content: "Blocked: do NOT click submit buttons unless explicitly instructed.",
                                })
                            );
                            continue;
                        }
                        setProgress(jobId, Math.min(95, stepPct + 5), `Step ${step}: running ${tc.name}`);
                        console.log(`[Agent Step ${step}] -> ${tc.name}`, tc.args);
                        const content = await invokeToolSafely(tc.name, tc.args);
                        history.push(
                            new ToolMessage({
                                tool_call_id: tc.id || `call_${step}_${tc.name}`,
                                name: tc.name,
                                content,
                            })
                        );
                        if (tc.name === "export_workflow_json" && exportState.workflowJson) {
                            exportedUrl = page.url();
                            if (!userWantsFill) {
                                const doneMsg = new AIMessage(
                                    `Exported ${exportState.workflowJson.WorkflowDescription} (${exportState.workflowJson.Activities.length} activities) to ${exportState.filePath}`
                                );
                                history.push(doneMsg);
                                return { messages: history, exportedWorkflow: exportState };
                            }
                        }
                    }
                    continue;
                }

                const textCalls = extractTextToolCalls(response.content);
                if (textCalls.length > 0) {
                    // Execute one text tool call per turn so the model observes real page state before acting next.
                    const call = textCalls[0];
                    const sig = JSON.stringify({ name: call.name, args: call.args });
                    history.push(
                        new AIMessage(typeof response.content === "string" ? response.content : JSON.stringify(response.content))
                    );

                    if (sig === lastCallSignature && lastCallFailed) {
                        history.push(
                            new HumanMessage(
                                `Stop repeating the failed call ${sig}. Call get_page_elements or use a different exact selector/text (for sidebar links, pass exact text like "Sign").`
                            )
                        );
                        continue;
                    }

                    if (call.name === "click_element" && /submit_form/i.test(String(call.args?.selectorOrText || "")) && !userWantsSubmit) {
                        history.push(new HumanMessage("Do NOT click submit buttons. Proceed with the remaining task or return final summary."));
                        continue;
                    }

                    if (call.name === "export_workflow_json" && exportedUrl === page.url()) {
                        const doneMsg = new AIMessage(
                            `Exported workflow JSON for ${exportState.workflowJson?.WorkflowDescription || "form"} to ${exportState.filePath}`
                        );
                        history.push(doneMsg);
                        return { messages: history, exportedWorkflow: exportState };
                    }

                    if (call.name === "get_page_elements" && lastElementsUrl === page.url() && lastCallSignature.includes("get_page_elements")) {
                        history.push(
                            new HumanMessage(
                                "You already inspected this exact page. Take the next action (click_element, fill_multiple_inputs, or export_workflow_json) or return your final summary."
                            )
                        );
                        continue;
                    }

                    setProgress(jobId, Math.min(95, stepPct + 5), `Step ${step}: running ${call.name}`);
                    console.log(`[Agent Step ${step} (text)] -> ${call.name}`, call.args);
                    const resultStr = await invokeToolSafely(call.name, call.args);
                    console.log(`[Agent Step ${step} (result)]`, resultStr.slice(0, 300));
                    lastCallSignature = sig;
                    lastCallFailed = /^(Click|Hover|Select|Tool error) /i.test(resultStr);
                    if (call.name === "get_page_elements") {
                        lastElementsUrl = page.url();
                    } else {
                        lastElementsUrl = "";
                    }

                    if (call.name === "export_workflow_json" && exportState.workflowJson) {
                        exportedUrl = page.url();
                        if (!userWantsFill) {
                            const doneMsg = new AIMessage(
                                `Exported ${exportState.workflowJson.WorkflowDescription} (${exportState.workflowJson.Activities.length} activities) to ${exportState.filePath}`
                            );
                            history.push(doneMsg);
                            return { messages: history, exportedWorkflow: exportState };
                        }
                    }

                    history.push(
                        new HumanMessage(
                            `Tool "${call.name}" result:\n${resultStr}\n\nRespond with ONE next tool call JSON (with "name" and "arguments") or a brief final summary if done.`
                        )
                    );
                    continue;
                }

                history.push(response);
                console.log(`[Agent Step ${step}] Done:`, response.content);
                return { messages: history, exportedWorkflow: exportState };
            }

            return { messages: history, exportedWorkflow: exportState };
        },
    };
}

app.get("/progress/:jobId", (req, res) => {
    const entry = getProgressEntry(req.params.jobId);
    if (!entry) {
        return res.status(404).json({
            percent: 0,
            message: "Job not found (server may have restarted).",
            state: "failed",
            error: "Job not found (server may have restarted). Please retry.",
        });
    }
    return res.status(200).json(entry);
});

app.get("/models", async (req, res) => {
    try {
        const baseURL = process.env.LM_STUDIO_BASE_URL || DEFAULT_LM_STUDIO_URL;
        const models = await fetchLmStudioModels(baseURL);
        return res.status(200).json({ success: true, baseURL, models });
    } catch (err) {
        return res.status(502).json({ success: false, error: err.message });
    }
});

async function runExportJob(body, jobId) {
    const targetUrl = body.url || "https://permiteyes.online/pembroke/building/buildinghome.php";
    const {
        permitName,
        department,
        workflowDescription,
        provider,
        model: modelName,
        prompt,
        useAi = true,
        includeBackOffice = true,
    } = body;

    setProgress(jobId, 5, "Opening browser...");
    const context = await getBrowserContext();
    let page = await context.newPage();

    setProgress(jobId, 15, `Navigating to ${targetUrl}...`);
    await page.goto(targetUrl, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
    });

    setProgress(jobId, 25, "Checking login...");
    await performLogin(page);

    if (permitName) {
        setProgress(jobId, 38, `Opening "${permitName}" form...`);
        ({ activePage: page } = await clickPageTarget(page, permitName));
    }

    let result;
    if (useAi) {
        setProgress(jobId, 48, "Extracting HTML form sections...");
        const chatModel = await createChatModel({ provider, model: modelName });
        result = await generateWorkflowJsonWithAI(page, chatModel, {
            permitName,
            department,
            workflowDescription,
            desiredPrompt: prompt,
            includeBackOffice,
            onProgress: ({ phase, completedChunks, totalChunks, label }) => {
                const pct = phase === "backoffice"
                    ? 95
                    : 50 + Math.round((completedChunks / Math.max(1, totalChunks)) * 43);
                setProgress(jobId, pct, label);
            },
        });
    } else {
        setProgress(jobId, 70, "Extracting workflow JSON...");
        result = await extractWorkflowJsonFromPage(page, {
            permitName,
            department,
            workflowDescription,
            includeBackOffice,
        });
    }

    const { workflowJson, meta } = result;
    setProgress(jobId, 98, "Saving JSON file...");
    const filePath = saveWorkflowJson(
        workflowJson,
        permitName || workflowJson.WorkflowDescription
    );

    const payload = {
        success: true,
        filePath,
        meta,
        workflowJson,
    };
    setProgress(jobId, 100, `Done (${meta.sectionCount} sections, ${meta.fieldCount} fields)`, "done", { result: payload });
    console.log(`Exported workflow JSON (${meta.generatedBy}) -> ${filePath} (${meta.sectionCount} sections, ${meta.fieldCount} fields)`);
    return payload;
}

async function runTestJob(body, jobId) {
    const targetUrl = body.url || "https://permiteyes.online/pembroke/building/buildinghome.php";
    const userPrompt =
        body.prompt ||
        "go to applications from sidebar then select sign then fill dummy data";

    setProgress(jobId, 10, "Opening browser...");
    const context = await getBrowserContext();
    const page = await context.newPage();

    setProgress(jobId, 20, `Navigating to ${targetUrl}...`);
    await page.goto(targetUrl, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
    });

    setProgress(jobId, 30, "Checking login...");
    await performLogin(page);

    const agent = await buildAgentForPage(
        page,
        {
            provider: body.provider,
            model: body.model,
        },
        jobId
    );
    const aiResult = await agent.invoke(
        {
            messages: [
                {
                    role: "user",
                    content: userPrompt,
                },
            ],
        },
        { recursionLimit: 30 }
    );

    const finalMessage = aiResult.messages.at(-1)?.content || "";
    const title = await page.title();

    const payload = {
        success: true,
        message: "Login & AI action executed",
        pageTitle: title,
        aiSummary: finalMessage,
        exportedFilePath: aiResult.exportedWorkflow?.filePath || null,
        workflowJson: aiResult.exportedWorkflow?.workflowJson || null,
    };
    setProgress(jobId, 100, "Completed", "done", { result: payload });
    return payload;
}

app.post("/export-json", async (req, res) => {
    const { jobId, async: runAsync } = req.body;
    if (runAsync && jobId) {
        setProgress(jobId, 2, "Queued export job...");
        runExportJob(req.body, jobId).catch((err) => {
            setProgress(jobId, 100, `Failed: ${err.message}`, "failed", { error: err.message });
            console.error("Error in /export-json:", err);
        });
        return res.status(202).json({ success: true, async: true, jobId });
    }

    try {
        const payload = await runExportJob(req.body, jobId);
        return res.status(200).json(payload);
    } catch (err) {
        setProgress(jobId, 100, `Failed: ${err.message}`, "failed", { error: err.message });
        console.error("Error in /export-json:", err);
        return res.status(500).json({
            success: false,
            error: err.message,
        });
    }
});

app.post("/test", async (req, res) => {
    const { jobId, async: runAsync } = req.body;
    if (runAsync && jobId) {
        setProgress(jobId, 2, "Queued AI job...");
        runTestJob(req.body, jobId).catch((err) => {
            setProgress(jobId, 100, `Failed: ${err.message}`, "failed", { error: err.message });
            console.error("Error in /test:", err);
        });
        return res.status(202).json({ success: true, async: true, jobId });
    }

    try {
        const payload = await runTestJob(req.body, jobId);
        return res.status(200).json(payload);
    } catch (err) {
        setProgress(jobId, 100, `Failed: ${err.message}`, "failed", { error: err.message });
        console.error("Error in /test:", err);
        return res.status(500).json({
            success: false,
            error: err.message,
        });
    }
});

const server = app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);
    const baseURL = (process.env.LM_STUDIO_BASE_URL || DEFAULT_LM_STUDIO_URL).replace(/\/+$/, "");
    try {
        const models = await fetchLmStudioModels(baseURL);
        const ids = models.map((m) => m.id).join(", ") || "none loaded";
        console.log(`LM Studio connected at ${baseURL} (models: ${ids})`);
    } catch (err) {
        console.warn(`LM Studio not connected at ${baseURL}: ${err.message}`);
    }
});
server.requestTimeout = 0;
server.headersTimeout = 0;
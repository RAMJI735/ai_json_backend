const fs = require("fs");
const path = require("path");

const OUTPUT_DIR = path.resolve(__dirname, "..", "exported_workflows");
const SAMPLE_JSON_PATH = path.join(__dirname, "sample.json");

const DB_MAPPING_BY_NAME = {
    SiteAddress: { DBField: "SiteAddress", DBTable: "application" },
    SiteMBL: { DBField: "MapBlockLot", DBTable: "application" },
    SiteUnitNo: { DBField: "UnitNumber", DBTable: "application" },
    OwnerName: { DBField: "OwnerName", DBTable: "application" },
    OwnerAddress: { DBField: "OwnerAddress", DBTable: "application" },
    OwnerPhone: { DBField: "OwnerPhone", DBTable: "application" },
    OwnerEmail: { DBField: "OwnerEmail", DBTable: "application" },
    AppName: { DBField: "AppName", DBTable: "application" },
    ApplicantAddress: { DBField: "ApplicantAddress", DBTable: "application" },
    AppPhone: { DBField: "AppPhone", DBTable: "application" },
    AppEmail: { DBField: "AppEmail", DBTable: "application" },
    MailCity: { DBField: "MailCity", DBTable: "application" },
    MailState: { DBField: "MailState", DBTable: "application" },
    MailZip: { DBField: "MailZip", DBTable: "application" },
    LCSName: { DBField: "ConName", DBTable: "applicationcontractor" },
    LCSLicNum: { DBField: "ConLicNum", DBTable: "applicationcontractor" },
    LCSLicExpDate: { DBField: "ConLicExpDate", DBTable: "applicationcontractor" },
    LCSCity: { DBField: "ConCity", DBTable: "applicationcontractor" },
    LCSState: { DBField: "ConState", DBTable: "applicationcontractor" },
    LCSZip: { DBField: "ConZip", DBTable: "applicationcontractor" },
    LCSPhone: { DBField: "ConPhone", DBTable: "applicationcontractor" },
    LCSEmail: { DBField: "ConEmail", DBTable: "applicationcontractor" },
    ConName: { DBField: "ConName", DBTable: "applicationcontractor" },
    ConLicType: { DBField: "ConLicType", DBTable: "applicationcontractor" },
    ConLicNum: { DBField: "ConLicNum", DBTable: "applicationcontractor" },
    ConLicExpDate: { DBField: "ConLicExpDate", DBTable: "applicationcontractor" },
    BusName: { DBField: "BusName", DBTable: "applicationcontractor" },
    BusLicType: { DBField: "BusLicType", DBTable: "applicationcontractor" },
    BusLicNum: { DBField: "BusLicNum", DBTable: "applicationcontractor" },
    BusLicExpDate: { DBField: "BusLicExpDate", DBTable: "applicationcontractor" },
    ConAddress: { DBField: "ConAddress", DBTable: "applicationcontractor" },
    ConCity: { DBField: "ConCity", DBTable: "applicationcontractor" },
    ConState: { DBField: "ConState", DBTable: "applicationcontractor" },
    ConZip: { DBField: "ConZip", DBTable: "applicationcontractor" },
    ConPhone: { DBField: "ConPhone", DBTable: "applicationcontractor" },
    ConAltPhone: { DBField: "ConAltPhone", DBTable: "applicationcontractor" },
    ConEmail: { DBField: "ConEmail", DBTable: "applicationcontractor" },
    EstimatedCost: { DBField: "EstimatedCost", DBTable: "application" },
    InsuranceWaiver: { DBField: "InsuranceWaiver", DBTable: "application" },
    CopySignedContract: { DBField: "CopySignedContract", DBTable: "application" },
    Declaration: { DBField: "Declaration", DBTable: "application" },
    DeclarationDate: { DBField: "DeclarationDate", DBTable: "application" },
};

const EXTERNAL_SOURCE_BY_NAME = {
    SiteAddress: {
        ExternalDataSourceType: "parcel-search-external-source",
        ExternalDataSourceActivityName: "Parcel Search",
        ExternalDataSourceFieldName: "PARCEL_SEARCH_ADDRESS",
        CanEditExternalValue: true,
    },
    SiteMBL: {
        ExternalDataSourceType: "parcel-search-external-source",
        ExternalDataSourceActivityName: "Parcel Search",
        ExternalDataSourceFieldName: "PARCEL_SEARCH_PARCELID",
    },
    SiteUnitNo: {
        ExternalDataSourceType: "parcel-search-external-source",
        ExternalDataSourceActivityName: "Parcel Search",
        ExternalDataSourceFieldName: "PARCEL_SEARCH_UNITNUMBER",
        CanEditExternalValue: true,
    },
};

const ADDRESS_PAIR_MERGE = {
    StrNumber: { targetName: "SiteAddress", label: "Site Address", required: true },
    StrName: { targetName: "SiteAddress", label: "Site Address", required: true },
    OwnerStNum: { targetName: "OwnerAddress", label: "Owner Address" },
    OwnerStName: { targetName: "OwnerAddress", label: "Owner Address" },
    SOwnerStNum: { targetName: "SOwnerAddress", label: "Secondary Owner Address" },
    AppStNum: { targetName: "ApplicantAddress", label: "Applicant Address" },
    AppStName: { targetName: "ApplicantAddress", label: "Applicant Address" },
    MailStNum: { targetName: "MailingAddress", label: "Mailing Address" },
    MailStName: { targetName: "MailingAddress", label: "Mailing Address" },
    LCSStNum: { targetName: "LCSAddress", label: "Address" },
    LCSStName: { targetName: "LCSAddress", label: "Address" },
    ConStNum: { targetName: "ConAddress", label: "Contractor Address" },
    ConStName: { targetName: "ConAddress", label: "Contractor Address" },
    WCStrNum: { targetName: "WCAddress", label: "Address" },
    WCStrName: { targetName: "WCAddress", label: "Address" },
    JobSiteStrNum: { targetName: "JobSiteAddress", label: "Job Site Address" },
    JobSiteStrName: { targetName: "JobSiteAddress", label: "Job Site Address" },
    PlanStNum: { targetName: "PlanAddress", label: "Planner Address" },
    PlanStName: { targetName: "PlanAddress", label: "Planner Address" },
};

const FIELD_RENAME_MAP = {
    MapBlockLotSelect: { Name: "SiteMBL", Label: "Map Block Lot", forceText: true },
    UnitNumber: { Name: "SiteUnitNo", Label: "Unit Number" },
    Zone: { Name: "SiteZone", Label: "Zone" },
    Location: { Name: "SiteLocation", Label: "Location" },
    addChk: { Name: "MailAddSameAs", Label: "Same As" },
    LCSSelect: { Name: "LCSName", Label: "Name", forceText: true },
    ConNameSelect: { Name: "ConName", Label: "Name", forceText: true },
};

const SKIP_FIELD_NAMES = new Set([
    "NoStrName",
    "NoMapBlockLotSelect",
    "NoStrNumber",
    "NoZone",
]);

function humanizeFieldName(name) {
    return String(name || "Field")
        .replace(/^(SOwner|Owner|App|Mail|LCS|Plan|Site|Con|WC|JobSite)/, "")
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/[_-]+/g, " ")
        .trim() || String(name || "Field");
}

function inferSectionFromFieldName(name, currentSection) {
    if (currentSection && currentSection !== "Application Details") return currentSection;
    if (/^(SiteAddress|SiteMBL|SiteZone|SiteUnitNo|SiteLocation|StrName|StrNumber|MapBlockLotSelect|Zone|UnitNumber|Location)$/i.test(name)) {
        return "Site Information";
    }
    if (/^(PoBox1|PoBoxNumber1|OwnerName|OwnerAddress|OwnerStNum|OwnerStName|OwnerCity|OwnerState|OwnerZip|OwnerPhone|OwnerEmail)$/i.test(name)) {
        return "Owner Information";
    }
    if (/^(SOwnerName|SOwnerAddress|SOwnerStNum|SOwnerStName|SOwnerCity|SOwnerState|SOwnerZip|SOwnerPhone|SOwnerEmail)$/i.test(name)) {
        return "Sign Owner Information";
    }
    if (/^(PoBox2|PoBoxNumber2|AppSameAsOwner|AppName|ApplicantAddress|AppStNum|AppStName|AppCity|AppState|AppZip|AppPhone|AppEmail)$/i.test(name)) {
        return "Applicant Information";
    }
    if (/^(PoBox|PoBoxNumber|addChk|MailAddSameAs|MailingAddress|MailStNum|MailStName|MailCity|MailState|MailZip)$/i.test(name)) {
        return "Mailing Address";
    }
    if (/^(NoContractorRequired|LowVoltageWork|HomeownerWork|LCSSelect|LCSName|LCSLicNum|LCSLicExpDate|LCSAddress|LCSStNum|LCSStName|LCSCity|LCSState|LCSZip|LCSPhone|LCSEmail|ConNameSelect|ConName|ConLicType|ConLicNum|ConLicExpDate|BusName|BusLicType|BusLicNum|BusLicExpDate|ConAddress|ConStNum|ConStName|ConCity|ConState|ConZip|ConPhone|ConAltPhone|ConEmail|DeptPublicSafetyLICNo)$/i.test(name)) {
        return "Contractor Information";
    }
    if (/^(PlanSameAsOwner|PlanName|PlanAddress|PlanStNum|PlanStName|PlanCity|PlanState|PlanZip|PlanPhone|PlanEmail)$/i.test(name)) {
        return "Planner Information";
    }
    if (/^WC|^JobSite/i.test(name)) {
        return "Worker's Compensation Insurance Affidavit";
    }
    if (/^(VarianceReq|VarianceReason|EstimatedCost|SetBack|Frontage)$/i.test(name)) {
        return "Other Details";
    }
    if (/^(SignType|Dime1|Dime2|TotalSF|Weight|MountingHeight|MountingFT|Support|Illuminated|Flashing|Internal|External)$/i.test(name)) {
        return "Sign Information";
    }
    if (/^(InsuranceCoverage|Insurance|InsuranceWaiver|OwnerNameDeclare|AppNameDeclare|OwnerEmailAutoFill|CopySignedContract|OwnerPhoneAutoFill)$/i.test(name)) {
        return "Owner's Insurance/Authorization";
    }
    if (/^(OwnerAgent|Declaration|DeclarationDate)$/i.test(name)) {
        return "Declaration";
    }
    return currentSection || "Application Details";
}

function normalizeSectionTitle(rawTitle) {
    let text = String(rawTitle || "").replace(/\s+/g, " ").trim();
    text = text.replace(/^SECTION\s+\d+\s*[-–:]\s*/i, "").replace(/^\d+\.\d+\s+/, "").trim();
    text = text.replace(/\s*Same As (Property )?Owner\s*$/i, "").trim();
    text = text.replace(/\s*Same As\s*$/i, "").trim();
    if (!text) return "Application Details";

    const lower = text.toLowerCase();
    if (lower === "owner" || lower === "owner information") return "Owner Information";
    if (lower === "property owner information") return "Property Owner Information";
    if (lower === "sign owner information") return "Sign Owner Information";
    if (lower === "applicant" || lower === "applicant information") return "Applicant Information";
    if (lower === "applicant mailing address" || lower === "mailing address") return "Mailing Address";
    if (lower === "contractor" || lower === "contractor information") return "Contractor Information";
    if (lower === "planner" || lower === "planner information") return "Planner Information";
    if (lower === "site information") return "Site Information";
    if (lower === "project location") return "Project Location";
    if (lower === "work details") return "Work Details";
    if (lower === "estimated cost") return "Estimated Cost";
    if (lower === "other details") return "Other Details";
    if (lower === "sign information") return "Sign Information";
    if (lower === "property owner authorization") return "Property Owner Authorization";
    if (lower === "owner's insurance/authorization") return "Owner's Insurance/Authorization";
    if (lower.startsWith("worker's compensation") || lower.startsWith("workers compensation")) {
        return "Worker's Compensation Insurance Affidavit (M.G.L c. 152 § 25C(6))";
    }
    if (lower === "declaration") return "Declaration";

    if (text === text.toUpperCase()) {
        return text
            .toLowerCase()
            .replace(/\b\w/g, (c) => c.toUpperCase());
    }
    return text;
}

/** Read sample.json template defaults so exported workflows mirror its structure. */
function loadSampleTemplate() {
    const fallback = {
        ApplicationDescriptionTemplate: "${SiteAddress}|${OwnerName}|${SiteMBL}",
        Department: "Building",
        Categories: [
            { Name: "Sign-off", Ordinal: 1 },
            { Name: "Pay Fee", Ordinal: 2 },
            { Name: "Issue Permit", Ordinal: 3 },
            { Name: "Inspections", Ordinal: 4 },
        ],
        AutoVoidGoBeyondActivityName: "Require user",
        AutoVoidDaysUntilVoid: 3,
        NumberPrefix: "W",
        StartingNumber: 1001,
        FixedClientApplicationNumberLength: 4,
        ResetClientAppNumberMonth: 1,
        ResetClientAppNumberDay: 1,
        EndActivityAutoSubmit: true,
        VisibleToPublic: true,
    };

    try {
        const sample = JSON.parse(fs.readFileSync(SAMPLE_JSON_PATH, "utf8"));
        const parcelSearch = sample.Activities?.find((a) => a.Type === "parcelsearch");
        const requireUser = sample.Activities?.find((a) => a.Type === "required-user");
        const complete = sample.Activities?.find((a) => a.Type === "complete");
        return {
            ...fallback,
            ApplicationDescriptionTemplate:
                sample.ApplicationDescriptionTemplate || fallback.ApplicationDescriptionTemplate,
            Department: sample.Department || fallback.Department,
            Categories: sample.Categories || fallback.Categories,
            AutoVoidGoBeyondActivityName:
                sample.AutoVoidGoBeyondActivityName || fallback.AutoVoidGoBeyondActivityName,
            AutoVoidDaysUntilVoid: sample.AutoVoidDaysUntilVoid ?? fallback.AutoVoidDaysUntilVoid,
            NumberPrefix: sample.NumberPrefix || fallback.NumberPrefix,
            StartingNumber: sample.StartingNumber ?? fallback.StartingNumber,
            FixedClientApplicationNumberLength:
                sample.FixedClientApplicationNumberLength ?? fallback.FixedClientApplicationNumberLength,
            ResetClientAppNumberMonth:
                sample.ResetClientAppNumberMonth ?? fallback.ResetClientAppNumberMonth,
            ResetClientAppNumberDay: sample.ResetClientAppNumberDay ?? fallback.ResetClientAppNumberDay,
            EndActivityAutoSubmit: sample.EndActivityAutoSubmit ?? fallback.EndActivityAutoSubmit,
            VisibleToPublic: sample.VisibleToPublic ?? fallback.VisibleToPublic,
            parcelSearchActivity: parcelSearch || {
                ActivityName: "Parcel Search",
                Type: "parcelsearch",
                Description: "Search and select property parcel",
                Required: true,
                HelpText: "You may search for your parcel by entering any of the following information",
                Routes: [{ Name: "Continue", ToActivity: "Require user", Conditions: [] }],
            },
            requireUserActivity: requireUser || {
                ActivityName: "Require user",
                Type: "required-user",
                Description: "Ensure user is logged in before proceeding",
                HelpText:
                    "Please log-in or create an account. This will allow you to check on the status, schedule inspections, and receive your permit online.",
                Routes: [{ Name: "Continue", ToActivity: "Application Approved", Conditions: [] }],
            },
            completeActivity: complete || {
                ActivityName: "Application Approved",
                Type: "complete",
                Description: "Application process is complete",
                AutoSubmit: true,
            },
        };
    } catch {
        return fallback;
    }
}

/** Extract compact, section-grouped raw form controls from the Playwright page. */
async function extractRawFormSections(page) {
    const raw = await page.evaluate(() => {
        const cleanText = (str) => (str || "").replace(/\s+/g, " ").trim();

        const detectPageHeading = () => {
            const candidates = [
                document.querySelector(".portlet-title .caption"),
                document.querySelector(".page-title"),
                document.querySelector(".caption-subject"),
                document.querySelector("h1"),
                document.querySelector("h2"),
                document.querySelector("h3"),
            ];
            for (const el of candidates) {
                const txt = cleanText(el?.textContent);
                if (txt && txt.length < 120) return txt;
            }
            return cleanText(document.title);
        };

        const findAssociatedLabelNode = (el) => {
            if (el.id) {
                const explicit = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
                if (explicit && explicit.getAttribute("for") !== "form_control_1") {
                    return explicit;
                }
            }

            const mdWrap = el.closest(".md-checkbox, .md-radio");
            if (mdWrap) {
                const lbl = mdWrap.querySelector("label");
                if (lbl) return lbl;
            }

            const col = el.closest("[class*='col-'], .input-group, td, th");
            if (col) {
                const visibleControls = Array.from(col.querySelectorAll("input:not([type='hidden']), select, textarea"))
                    .filter((c) => !c.classList.contains("display-none") && c.style.display !== "none");
                if (visibleControls.length <= 1) {
                    const colLabel = col.querySelector("label, .control-label");
                    if (colLabel) return colLabel;

                    // Horizontal Bootstrap row: either <label class="col-md-2"> or <div class="col-md-5"><label>...</label></div>
                    const prev = col.previousElementSibling;
                    if (prev) {
                        if (prev.matches("label, .control-label")) return prev;
                        if (prev.querySelectorAll("input:not([type='hidden']), select, textarea").length === 0) {
                            const prevLabel = prev.querySelector("label, .control-label");
                            if (prevLabel) return prevLabel;
                        }
                    }
                }
            }

            let sib = el.previousElementSibling;
            while (sib) {
                if (sib.tagName === "LABEL") return sib;
                if (sib.matches("input, select, textarea")) break;
                sib = sib.previousElementSibling;
            }
            return null;
        };

        const getColumnScopedLabel = (el) => {
            const labelNode = findAssociatedLabelNode(el);
            if (labelNode) {
                // If inline input lives inside label (e.g., WCCategory1 or WCAppName), strip verbose sentence
                if (labelNode.contains(el) && cleanText(labelNode.textContent).length > 100) {
                    return "";
                }
                const txt = cleanText(labelNode.textContent).replace(/\*/g, "").trim();
                if (txt && txt.length < 120) return txt;
            }
            const placeholder = cleanText(el.getAttribute("placeholder"));
            if (placeholder && !/^enter\b/i.test(placeholder)) return placeholder;
            return "";
        };

        const hasVisibleStar = (node) => {
            if (!node) return false;
            const spans = Array.from(node.querySelectorAll("span.required, .required"));
            for (const sp of spans) {
                if (sp.classList.contains("display-none") || window.getComputedStyle(sp).display === "none") continue;
                if (/\*/.test(sp.textContent || "")) return true;
            }
            // Check direct text nodes of label for literal * (not inside hidden child spans)
            for (const child of node.childNodes) {
                if (child.nodeType === 3 && /\*/.test(child.textContent || "")) return true;
            }
            return false;
        };

        const isRequired = (el) => {
            if (el.required || el.classList.contains("required")) return true;
            const labelNode = findAssociatedLabelNode(el);
            if (hasVisibleStar(labelNode)) return true;

            const col = el.closest("[class*='col-'], td, th");
            if (col) {
                const visibleControls = Array.from(col.querySelectorAll("input:not([type='hidden']), select, textarea"))
                    .filter((c) => !c.classList.contains("display-none") && c.style.display !== "none");
                if (visibleControls.length <= 1 && hasVisibleStar(col)) return true;
            }
            return false;
        };

        const detectConditionalHint = (el) => {
            const name = el.name || el.id || "";
            if (/^PoBoxNumber1$/i.test(name)) return [{ Field: "PoBox1", Operator: "EXISTS", Value: "PO Box" }];
            if (/^PoBoxNumber2$/i.test(name)) return [{ Field: "PoBox2", Operator: "EXISTS", Value: "PO Box" }];
            if (/^PoBoxNumber$/i.test(name)) return [{ Field: "PoBox", Operator: "EXISTS", Value: "PO Box" }];
            if (/^AuthorizeNo$/i.test(name)) return [{ Field: "AuthorizeNoNA", Operator: "NOT_EXISTS", Value: "Not Applicable" }];
            if (/^WCNoEmployee$/i.test(name)) {
                return [{ Field: "WCCategory", Operator: "IS", Value: "I am an employer with employees (full and/or part-time).*" }];
            }
            if (/^WCProjectTypeOther$/i.test(name)) return [{ Field: "WCProjectType", Operator: "IS", Value: "Other" }];
            if (/^Insurance$/i.test(name)) return [{ Field: "InsuranceCoverage", Operator: "IS", Value: "Yes" }];
            if (/^(InsuranceWaiver|OwnerEmailAutoFill|CopySignedContract)$/i.test(name) && el.closest("#OwnInsuranceDiv1, #OwnInsuranceDiv2")) {
                return [{ Field: "InsuranceCoverage", Operator: "IS_NOT", Value: "Yes" }];
            }
            if (/^Owner(StNum|StName|Address)$/i.test(name) && el.closest("#HideStrNumName1")) {
                return [{ Field: "PoBox1", Operator: "NOT_EXISTS", Value: "PO Box" }];
            }
            if (/^App(StNum|StName)|ApplicantAddress$/i.test(name) && el.closest("#HideStrNumName2")) {
                return [{ Field: "PoBox2", Operator: "NOT_EXISTS", Value: "PO Box" }];
            }
            if (/^Mail(StNum|StName)|MailingAddress$/i.test(name) && el.closest("#HideStrNumName")) {
                return [{ Field: "PoBox", Operator: "NOT_EXISTS", Value: "PO Box" }];
            }

            const hiddenParent = el.closest(".display-none, [style*='display: none'], [style*='display:none']");
            if (!hiddenParent && window.getComputedStyle(el).display !== "none") return null;

            const containerId = hiddenParent?.id || el.id || "";
            if (/^VarianceDiv$/i.test(containerId) || /VarianceReason/i.test(name)) {
                return [{ Field: "VarianceReq", Operator: "IS", Value: "Yes" }];
            }
            if (/^FlashingDiv$/i.test(containerId)) {
                return [{ Field: "Flashing", Operator: "IS", Value: "Yes" }];
            }
            return null;
        };

        const isSectionHeaderElement = (el) => {
            if (el.closest("#modelWindow, #AddNewRequestModal, #menu-highlighter, .md-checkbox, .md-radio, .portlet-title")) {
                return false;
            }
            // Match PermitEyes section title bars directly (.title-bg label > b) even when section bar has inline checkbox/select
            if (el.matches(".title-bg label > b, .title-bg .row > label:first-child")) {
                const txt = cleanText(el.textContent);
                return Boolean(txt && txt.length <= 120);
            }
            if (el.querySelectorAll("input:not([type='hidden']), select, textarea").length > 0) return false;
            if (el.querySelector("h1, h2, h3, h4, .form-section")) return false;

            const txt = cleanText(el.textContent);
            if (!txt || txt.length > 120) return false;
            if (/^(SIGN APPLICATION|CONFIRM LOGOUT|APPLICATION FOR PERMIT.*)$/i.test(txt)) return false;

            if (el.matches("h1, h2, h3, h4, .form-section, fieldset > legend")) {
                return true;
            }
            return /^(SECTION\s+\d+\s*[-–:]|2\.\d+\s+|WORKER'?S\s+COMPENSATION|DECLARATION$)/i.test(txt);
        };

        const nodes = Array.from(
            document.querySelectorAll(
                ".title-bg label > b, .title-bg .row > label:first-child, h1, h2, h3, h4, div, span, p, b, strong, .form-section, fieldset > legend, input, select, textarea"
            )
        );

        let currentSection = "Application Details";
        const extracted = [];
        const radioGroups = new Map();
        const checkboxGroups = new Map();

        for (const el of nodes) {
            if (isSectionHeaderElement(el)) {
                currentSection = cleanText(el.textContent);
                continue;
            }

            if (!el.matches("input, select, textarea")) continue;
            if (el.closest("#modelWindow, #AddNewRequestModal, #menu-highlighter, #NoSiteInfoDiv")) continue;

            const rawType = el.tagName.toLowerCase() === "input" ? (el.type || "text").toLowerCase() : el.tagName.toLowerCase();
            if (["hidden", "button", "submit", "reset"].includes(rawType)) continue;
            if (/View$/i.test(el.id || el.name || "")) continue;

            const rawName = el.name || el.id || "";
            if (!rawName) continue;
            const isArrayCheckbox = rawType === "checkbox" && rawName.endsWith("[]");
            const name = isArrayCheckbox ? rawName.slice(0, -2) : rawName;

            const required = isRequired(el);
            const condHint = detectConditionalHint(el);

            if (rawType === "radio") {
                const groupKey = `${currentSection}::${name}`;
                const optionLabel = getColumnScopedLabel(el) || el.value || "Option";
                const optionValue = el.value || optionLabel;
                if (!radioGroups.has(groupKey)) {
                    const col = el.closest("[class*='col-']");
                    const groupLabelEl =
                        col?.querySelector(":scope > label, :scope > .control-label") ||
                        el.closest(".form-group")?.querySelector(":scope > label, :scope > .control-label, :scope > div > label");
                    const groupRequired = hasVisibleStar(groupLabelEl);
                    const groupLabel = cleanText(groupLabelEl?.textContent)
                        .replace(/\*/g, "")
                        .replace(/\(required\)/i, "")
                        .trim() || "";
                    const entry = {
                        section: currentSection,
                        label: groupLabel,
                        htmlType: "radio",
                        name,
                        required: required || groupRequired,
                        options: [],
                        conditional: condHint,
                    };
                    radioGroups.set(groupKey, entry);
                    extracted.push(entry);
                }
                radioGroups.get(groupKey).options.push({ Label: optionLabel, Value: optionValue });
                continue;
            }

            if (isArrayCheckbox) {
                const groupKey = `${currentSection}::${name}`;
                const optionLabel = getColumnScopedLabel(el) || el.value || "Option";
                const optionValue = el.value && el.value !== "on" ? el.value : optionLabel;
                if (!checkboxGroups.has(groupKey)) {
                    const groupLabelEl = el.closest(".form-group, .row")?.previousElementSibling?.querySelector("label") ||
                        el.closest(".form-group")?.querySelector(":scope > label, :scope > .control-label");
                    const groupLabel = cleanText(groupLabelEl?.textContent)
                        .replace(/\*/g, "")
                        .replace(/\(required\)/i, "")
                        .trim() || "";
                    const entry = {
                        section: currentSection,
                        label: groupLabel,
                        htmlType: "checkbox",
                        name,
                        required: required || hasVisibleStar(groupLabelEl),
                        options: [],
                        conditional: condHint,
                    };
                    checkboxGroups.set(groupKey, entry);
                    extracted.push(entry);
                }
                checkboxGroups.get(groupKey).options.push({ Label: optionLabel, Value: optionValue });
                continue;
            }

            const entry = {
                section: currentSection,
                label: getColumnScopedLabel(el),
                htmlTag: el.tagName.toLowerCase(),
                htmlType: rawType,
                name,
                required,
                readOnly: Boolean(el.readOnly),
                isDatePicker: el.classList.contains("date-picker") || undefined,
                conditional: condHint,
            };

            if (entry.htmlTag === "select") {
                const opts = Array.from(el.options)
                    .filter((o) => o.value !== "" && !/^-*select/i.test(cleanText(o.text)))
                    .map((o) => ({ Label: cleanText(o.text), Value: o.value }));
                entry.optionsCount = opts.length;
                if (opts.length > 0 && opts.length <= 15) {
                    entry.options = opts;
                }
            } else if (rawType === "checkbox") {
                const optVal = el.value && el.value !== "on" ? el.value : "Yes";
                entry.options = [{ Label: optVal, Value: optVal }];
            }

            extracted.push(entry);
        }

        return {
            url: window.location.href,
            title: cleanText(document.title),
            heading: detectPageHeading(),
            fields: extracted,
        };
    });

    const mergedFields = [];
    const seenMerged = new Set();
    let seenSecondaryOwner = false;

    for (const rawField of raw.fields) {
        if (SKIP_FIELD_NAMES.has(rawField.name)) continue;
        if (/^SOwner/i.test(rawField.name)) seenSecondaryOwner = true;

        const sectionName = inferSectionFromFieldName(rawField.name, normalizeSectionTitle(rawField.section));

        let effectiveName = rawField.name;
        if (effectiveName === "OwnerStName" && seenSecondaryOwner && seenMerged.has(`${sectionName}::OwnerAddress`)) {
            effectiveName = "SOwnerStNum";
        }

        const mergeRule = ADDRESS_PAIR_MERGE[effectiveName];
        if (mergeRule) {
            const targetSection = mergeRule.sectionHint || sectionName;
            const mergeKey = `${targetSection}::${mergeRule.targetName}`;
            if (seenMerged.has(mergeKey)) continue;
            seenMerged.add(mergeKey);
            mergedFields.push({
                section: targetSection,
                label: mergeRule.label,
                htmlTag: "input",
                htmlType: "text",
                name: mergeRule.targetName,
                required: Boolean(mergeRule.required || rawField.required),
                readOnly: false,
                options: null,
                conditional: rawField.conditional || null,
            });
            continue;
        }

        const renameRule = FIELD_RENAME_MAP[effectiveName];
        if (renameRule) {
            const key = `${sectionName}::${renameRule.Name}`;
            if (seenMerged.has(key)) continue;
            seenMerged.add(key);
            mergedFields.push({
                ...rawField,
                section: sectionName,
                name: renameRule.Name,
                label: renameRule.Label,
                htmlTag: renameRule.forceText ? "input" : rawField.htmlTag,
                htmlType: renameRule.forceText ? "text" : rawField.htmlType,
                options: renameRule.forceText ? null : rawField.options || null,
                conditional: /^(LCSName|ConName)$/.test(renameRule.Name) ? null : rawField.conditional,
            });
            continue;
        }

        const dedupKey = `${sectionName}::${effectiveName}`;
        if (seenMerged.has(dedupKey)) continue;
        seenMerged.add(dedupKey);

        const isRecordListSelect = rawField.htmlTag === "select" && (rawField.optionsCount || 0) > 15;
        mergedFields.push({
            ...rawField,
            section: sectionName,
            name: effectiveName,
            label: rawField.label || humanizeFieldName(effectiveName),
            htmlTag: isRecordListSelect ? "input" : rawField.htmlTag,
            htmlType: isRecordListSelect ? "text" : rawField.htmlType,
            options: isRecordListSelect ? null : rawField.options || null,
        });
    }

    const sections = [];
    const bySection = new Map();
    for (const field of mergedFields) {
        if (!bySection.has(field.section)) {
            const group = { sectionName: field.section, fields: [] };
            bySection.set(field.section, group);
            sections.push(group);
        }
        bySection.get(field.section).fields.push(field);
    }

    return {
        url: raw.url,
        title: raw.title,
        heading: raw.heading,
        totalFields: mergedFields.length,
        sections,
    };
}

/** Normalize a single field object to match sample.json's exact schema keys. */
function normalizeSampleField(rawField, fallbackField = {}) {
    const rawName = rawField.Name || fallbackField.name || "Field";
    const rename = FIELD_RENAME_MAP[rawName];
    const name = rename?.Name || rawName;
    const inferredType = inferFieldType(fallbackField);
    const specializedTypes = new Set(["phone", "email", "date", "today", "currency", "calculated", "checkbox", "radio", "textarea", "dropdown"]);
    let type = String(
        rename?.forceText
            ? "text"
            : specializedTypes.has(inferredType)
                ? inferredType
                : (rawField.Type || inferredType)
    );
    if (type.toLowerCase() === "number") type = "text";
    const dbInfo = DB_MAPPING_BY_NAME[name] || {};
    const externalInfo = EXTERNAL_SOURCE_BY_NAME[name] || {};

    const supportsOptions = ["dropdown", "radio", "checkbox"].includes(type.toLowerCase());
    let options = null;
    if (supportsOptions) {
        const candidateOpts =
            Array.isArray(rawField.Options) && rawField.Options.length > 0
                ? rawField.Options.map((o) => ({
                      Label: String(o.Label ?? o.label ?? o.Value ?? o.value ?? ""),
                      Value: String(o.Value ?? o.value ?? o.Label ?? o.label ?? ""),
                  }))
                : fallbackField.options || null;
        options = candidateOpts && candidateOpts.length <= 25 ? candidateOpts : null;
    }

    let label = String(rename?.Label || rawField.Label || fallbackField.label || humanizeFieldName(name));
    if (name === "Declaration") {
        label = "Applicant Declaration";
        options = [{ Label: "I Agree", Value: "I Agree" }];
    } else if (name === "WCDeclaration") {
        label = "Instructions Agreement";
        options = [{ Label: "I Agree", Value: "I Agree" }];
    } else if (name === "WCNoEmployee") {
        label = "How Many Employees?";
    } else if (name === "AppNameDeclare") {
        label = "Applicant / Agent Name";
    } else if (name === "OwnerNameDeclare") {
        label = "Property Owner Name";
    } else if (name === "WCAppName") {
        label = "Applicant Name";
    } else if (name === "OwnerAgent") {
        label = "Owner / Authorized Agent";
    }

    const normalized = {
        Label: label,
        Type: type,
        Name: name,
        Required: Boolean(rawField.Required || fallbackField.required || false),
        DBField: rawField.DBField !== undefined && rawField.DBField !== null ? rawField.DBField : (dbInfo.DBField ?? null),
        DBTable: rawField.DBTable !== undefined && rawField.DBTable !== null ? rawField.DBTable : (dbInfo.DBTable ?? null),
        Content: rawField.Content ?? null,
        MinValue: rawField.MinValue ?? 0,
        MinLength: rawField.MinLength ?? 0,
        MatchedTemplateCode: rawField.MatchedTemplateCode || name,
        Options: options,
        ConditionallyVisible: Array.isArray(rawField.ConditionallyVisible)
            ? rawField.ConditionallyVisible
            : (Array.isArray(fallbackField.conditional) ? fallbackField.conditional : null),
        ConditionallyRequired: Array.isArray(rawField.ConditionallyRequired)
            ? rawField.ConditionallyRequired
            : null,
        ChildFields: rawField.ChildFields ?? null,
        TableLayout: rawField.TableLayout ?? null,
        ...externalInfo,
    };

    if (rawField.AllowEdit !== undefined) normalized.AllowEdit = Boolean(rawField.AllowEdit);
    else if (normalized.Type === "calculated") normalized.AllowEdit = !fallbackField.readOnly;
    if (Array.isArray(rawField.FormulaOutputs)) normalized.FormulaOutputs = rawField.FormulaOutputs;
    if (rawField.HelpText) normalized.HelpText = rawField.HelpText;
    if (rawField.HTMLContent) normalized.HTMLContent = rawField.HTMLContent;

    return normalized;
}

function inferFieldType(item = {}) {
    const name = item.name || "";
    const label = item.label || "";
    if (item.htmlTag === "textarea" || item.htmlType === "textarea") return "textarea";
    if (item.htmlTag === "select") return "dropdown";
    if (item.htmlType === "radio") return "radio";
    if (item.htmlType === "checkbox") return "checkbox";
    if (/^(DeclarationDate|WCAppDate)$/i.test(name)) return "today";
    if (item.htmlType === "date" || item.isDatePicker || /Date$/i.test(name)) return "date";
    if (item.htmlType === "email" || /email/i.test(name)) return "email";
    if (item.htmlType === "tel" || /phone/i.test(name)) return "phone";
    if (/cost|fee|amount/i.test(name) || (item.htmlType === "number" && /cost|value|amount|fee/i.test(label))) {
        return "currency";
    }
    if (item.readOnly && /AutoFill|Declare|Total|WCAppName/i.test(name)) return "calculated";
    return "text";
}

/** Extract JSON object or array from LLM response text (strips markdown fences/prose). */
function parseJsonFromModelResponse(rawContent) {
    const text = typeof rawContent === "string" ? rawContent : JSON.stringify(rawContent || "");
    const cleaned = text.replace(/```(?:json)?/gi, "").replace(/```/g, "").trim();

    try {
        return JSON.parse(cleaned);
    } catch {
        for (let i = 0; i < cleaned.length; i++) {
            const opener = cleaned[i];
            if (opener !== "{" && opener !== "[") continue;
            const closer = opener === "{" ? "}" : "]";
            let depth = 0;
            let inStr = false;
            let escaped = false;
            for (let j = i; j < cleaned.length; j++) {
                const ch = cleaned[j];
                if (escaped) escaped = false;
                else if (ch === "\\") escaped = true;
                else if (ch === '"') inStr = !inStr;
                else if (!inStr) {
                    if (ch === opener) depth++;
                    else if (ch === closer && --depth === 0) {
                        try {
                            return JSON.parse(cleaned.slice(i, j + 1));
                        } catch {
                            break;
                        }
                    }
                }
            }
        }
    }
    return null;
}

/** Assemble the full sample.json workflow envelope from section activities. */
function buildWorkflowEnvelope(rawForm, sectionActivities, template, options = {}) {
    const firstSectionName = sectionActivities[0]?.ActivityName || template.completeActivity.ActivityName;
    const activitiesWithRoutes = sectionActivities.map((sec, idx) => ({
        ActivityName: sec.ActivityName,
        Fields: sec.Fields,
        Routes: [
            {
                Name: "Continue",
                ToActivity: sectionActivities[idx + 1]?.ActivityName || template.completeActivity.ActivityName,
                Conditions: [],
            },
        ],
    }));

    const permitLabel = options.permitName || rawForm.heading || rawForm.title || "Permit";
    const department =
        options.department ||
        (/\/building\//i.test(rawForm.url) ? "Building" : template.Department);

    const requireUser = {
        ...template.requireUserActivity,
        Routes: [{ Name: "Continue", ToActivity: firstSectionName, Conditions: [] }],
    };

    return {
        WorkflowDescription:
            options.workflowDescription ||
            (/^apply for/i.test(permitLabel) ? permitLabel : `Apply for a ${permitLabel} Permit`),
        ApplicationDescriptionTemplate: template.ApplicationDescriptionTemplate,
        Department: department,
        Activities: [
            template.parcelSearchActivity,
            requireUser,
            ...activitiesWithRoutes,
            template.completeActivity,
        ],
        Categories: template.Categories,
        AutoVoidGoBeyondActivityName: template.AutoVoidGoBeyondActivityName,
        AutoVoidDaysUntilVoid: template.AutoVoidDaysUntilVoid,
        NumberPrefix: template.NumberPrefix,
        StartingNumber: template.StartingNumber,
        FixedClientApplicationNumberLength: template.FixedClientApplicationNumberLength,
        ResetClientAppNumberMonth: template.ResetClientAppNumberMonth,
        ResetClientAppNumberDay: template.ResetClientAppNumberDay,
        EndActivityAutoSubmit: template.EndActivityAutoSubmit,
        VisibleToPublic: template.VisibleToPublic,
    };
}

/**
 * Use the active AI model to convert the page's HTML form sections into sample.json structure.
 * Chunks 1 section per call (max 10 fields) so even local 3B models stay accurate and fast.
 */
async function generateWorkflowJsonWithAI(page, model, options = {}) {
    const { HumanMessage, SystemMessage } = await import("@langchain/core/messages");
    const template = loadSampleTemplate();
    const rawForm = await extractRawFormSections(page);

    const systemInstruction = [
        "You convert extracted HTML form sections into the exact JSON structure of sample.json.",
        "Return ONLY valid JSON with no markdown, no comments, and no explanation.",
        "Output shape:",
        '{"WorkflowDescription":"Apply for a <Name> Permit","Department":"Building","Activities":[{"ActivityName":"<Section Name>","Fields":[{"Label":"...","Type":"text|dropdown|radio|checkbox|textarea|date|today|phone|email|currency|calculated","Name":"...","Required":true,"DBField":null,"DBTable":null,"MatchedTemplateCode":"...","Options":null,"ConditionallyVisible":null,"ConditionallyRequired":null}]}]}',
        "Rules:",
        "- Preserve EVERY field and the exact sectionName as ActivityName.",
        "- Fields like SiteAddress, SiteMBL, LCSName, ConName, OwnerAddress, ApplicantAddress, MailingAddress, ConAddress, WCAddress, JobSiteAddress, PlanAddress are ALWAYS Type 'text' with Options: null.",
        "- Only dropdown/radio/checkbox fields have Options as [{\"Label\":...,\"Value\":...}]. All other fields MUST have Options: null.",
        "- Preserve Required: true whenever input field has required: true.",
        "- Preserve conditional hints as ConditionallyVisible.",
        options.desiredPrompt ? `- Extra user requirement: ${options.desiredPrompt}` : "",
    ].filter(Boolean).join("\n");

    const chunks = [];
    for (const sec of rawForm.sections) {
        if (sec.fields.length > 10) {
            for (let offset = 0; offset < sec.fields.length; offset += 10) {
                chunks.push([{ sectionName: sec.sectionName, fields: sec.fields.slice(offset, offset + 10) }]);
            }
        } else {
            chunks.push([sec]);
        }
    }

    const aiActivities = [];
    let aiWorkflowDesc = null;
    let aiDepartment = null;
    let aiSuccessCount = 0;

    for (let idx = 0; idx < chunks.length; idx++) {
        const chunkNames = chunks[idx].map((s) => s.sectionName).join(", ");
        options.onProgress?.({
            phase: "ai-chunk",
            completedChunks: idx,
            totalChunks: chunks.length,
            label: `AI processing ${idx + 1}/${chunks.length}: ${chunkNames}`,
        });

        const promptPayload = JSON.stringify({
            pageTitle: rawForm.title,
            pageHeading: rawForm.heading,
            permitName: options.permitName || undefined,
            chunkIndex: `${idx + 1}/${chunks.length}`,
            sections: chunks[idx],
        });

        let parsed = null;
        for (let attempt = 1; attempt <= 2 && !parsed; attempt++) {
            const reminder = attempt === 1
                ? "Convert this HTML section into sample.json Activities JSON:"
                : "Your previous reply was not valid JSON. Return ONLY raw JSON matching {\"Activities\":[...]} with no prose:";
            let res;
            try {
                res = await model.invoke([
                    new SystemMessage(systemInstruction),
                    new HumanMessage(`${reminder}\n${promptPayload}`),
                ]);
            } catch (err) {
                if ((err?.status === 429 || err?.response?.status === 429) && attempt === 1) {
                    await new Promise((r) => setTimeout(r, 15000));
                    res = await model.invoke([
                        new SystemMessage(systemInstruction),
                        new HumanMessage(`${reminder}\n${promptPayload}`),
                    ]);
                } else {
                    throw err;
                }
            }
            parsed = parseJsonFromModelResponse(res.content);
        }

        const expectedSectionName = chunks[idx][0]?.sectionName;
        if (parsed && Array.isArray(parsed.Activities)) {
            aiSuccessCount++;
            if (idx === 0) {
                aiWorkflowDesc = parsed.WorkflowDescription || aiWorkflowDesc;
                aiDepartment = parsed.Department || aiDepartment;
            }
            const rawFieldLookup = new Map(
                chunks[idx].flatMap((s) => s.fields.map((f) => [f.name, f]))
            );
            for (const act of parsed.Activities) {
                const fields = (act.Fields || []).map((f) => {
                    const orig = rawFieldLookup.get(f.Name) || {};
                    return normalizeSampleField(f, orig);
                });
                if (fields.length > 0) {
                    const actName = expectedSectionName || act.ActivityName || "Application Details";
                    const existing = aiActivities.find((a) => a.ActivityName === actName);
                    if (existing) existing.Fields.push(...fields);
                    else aiActivities.push({ ActivityName: actName, Fields: fields });
                }
            }
        } else {
            for (const sec of chunks[idx]) {
                const fields = sec.fields.map((f) => normalizeSampleField({ Name: f.name }, f));
                const existing = aiActivities.find((a) => a.ActivityName === sec.sectionName);
                if (existing) existing.Fields.push(...fields);
                else aiActivities.push({ ActivityName: sec.sectionName, Fields: fields });
            }
        }

        options.onProgress?.({
            phase: "ai-chunk-done",
            completedChunks: idx + 1,
            totalChunks: chunks.length,
            label: `Completed batch ${idx + 1}/${chunks.length}`,
        });
    }

    const workflowJson = buildWorkflowEnvelope(rawForm, aiActivities, template, {
        ...options,
        workflowDescription: options.workflowDescription || aiWorkflowDesc,
        department: options.department || aiDepartment,
    });

    return {
        workflowJson,
        meta: {
            sourceUrl: rawForm.url,
            sectionCount: aiActivities.length,
            fieldCount: aiActivities.reduce((sum, a) => sum + a.Fields.length, 0),
            generatedBy: aiSuccessCount > 0 ? "ai" : "fallback",
            aiChunksSucceeded: `${aiSuccessCount}/${chunks.length}`,
        },
    };
}

/** Deterministic fallback extractor (without LLM calls). */
async function extractWorkflowJsonFromPage(page, options = {}) {
    const template = loadSampleTemplate();
    const rawForm = await extractRawFormSections(page);
    const sectionActivities = rawForm.sections.map((sec) => ({
        ActivityName: sec.sectionName,
        Fields: sec.fields.map((f) => normalizeSampleField({ Name: f.name }, f)),
    }));

    const workflowJson = buildWorkflowEnvelope(rawForm, sectionActivities, template, options);
    return {
        workflowJson,
        meta: {
            sourceUrl: rawForm.url,
            sectionCount: sectionActivities.length,
            fieldCount: rawForm.totalFields,
            generatedBy: "deterministic",
        },
    };
}

/** Save generated workflow JSON to exported_workflows/<slug>.json and return the saved path. */
function saveWorkflowJson(workflowJson, nameHint = "workflow") {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    const slug = String(nameHint)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "workflow";
    const filePath = path.join(OUTPUT_DIR, `${slug}.json`);
    fs.writeFileSync(filePath, JSON.stringify(workflowJson, null, 4), "utf8");
    return filePath;
}

module.exports = {
    extractRawFormSections,
    extractWorkflowJsonFromPage,
    generateWorkflowJsonWithAI,
    saveWorkflowJson,
};

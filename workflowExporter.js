const fs = require("fs");
const path = require("path");

const OUTPUT_DIR = path.resolve(__dirname, "..", "exported_workflows");
const SAMPLE_JSON_PATH = path.join(__dirname, "sample.json");

const DB_MAPPING_BY_NAME = {
    SiteAddress: { DBField: "SiteAddress", DBTable: "application" },
    SiteMBL: { DBField: "MapBlockLot", DBTable: "application" },
    SiteUnitNo: { DBField: "UnitNumber", DBTable: "application" },
    PoBoxNumber1: { DBField: "OwnerAddress", DBTable: "application" },
    OwnerName: { DBField: "OwnerName", DBTable: "application" },
    OwnerAddress: { DBField: "OwnerAddress", DBTable: "application" },
    OwnerCity: { DBField: "OwnerCityStateZip", DBTable: "application" },
    OwnerState: { DBField: "OwnerCityStateZip", DBTable: "application" },
    OwnerZip: { DBField: "OwnerCityStateZip", DBTable: "application" },
    OwnerPhone: { DBField: "OwnerPhone", DBTable: "application" },
    OwnerEmail: { DBField: "OwnerEmail", DBTable: "application" },
    PoBoxNumber2: { DBField: "ApplicantAddress", DBTable: "application" },
    AppName: { DBField: "AppName", DBTable: "application" },
    ApplicantAddress: { DBField: "ApplicantAddress", DBTable: "application" },
    AppCity: { DBField: "AppCityStateZip", DBTable: "application" },
    AppState: { DBField: "AppCityStateZip", DBTable: "application" },
    AppZip: { DBField: "AppCityStateZip", DBTable: "application" },
    AppPhone: { DBField: "AppPhone", DBTable: "application" },
    AppEmail: { DBField: "AppEmail", DBTable: "application" },
    PoBoxNumber: { DBField: "MailingAddress", DBTable: "application" },
    MailingAddress: { DBField: null, DBTable: "application" },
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
    WCName: { DBField: "WCName", DBTable: "workersaffidavit" },
    WCAddress: { DBField: "WCAddress", DBTable: "workersaffidavit" },
    WCCity: { DBField: "WCCity", DBTable: "workersaffidavit" },
    WCState: { DBField: "WCState", DBTable: "workersaffidavit" },
    WCZip: { DBField: "WCZip", DBTable: "workersaffidavit" },
    WCPhone: { DBField: "WCPhone", DBTable: "workersaffidavit" },
    WCCategory: { DBField: "WCCategory", DBTable: "workersaffidavit" },
    WCNoEmployee: { DBField: "WCNoEmployee", DBTable: "workersaffidavit" },
    WCProjectType: { DBField: "WCProjectType", DBTable: "workersaffidavit" },
    WCProjectTypeOther: { DBField: "WCProjectTypeOther", DBTable: "workersaffidavit" },
    WCInsuranceCompanyName: { DBField: "WCInsuranceCompanyName", DBTable: "workersaffidavit" },
    WCPolicyNumber: { DBField: "WCPolicyNumber", DBTable: "workersaffidavit" },
    WCExpirationDate: { DBField: "WCExpirationDate", DBTable: "workersaffidavit" },
    JobSiteAddress: { DBField: "JobSiteAddress", DBTable: "workersaffidavit" },
    JobSiteCity: { DBField: "JobSiteCity", DBTable: "workersaffidavit" },
    JobSiteState: { DBField: "JobSiteState", DBTable: "workersaffidavit" },
    JobSiteZip: { DBField: "JobSiteZip", DBTable: "workersaffidavit" },
    WCAppPhone: { DBField: "WCAppPhone", DBTable: "workersaffidavit" },
    WCAppDate: { DBField: "WCAppDate", DBTable: "workersaffidavit" },
    WCDeclaration: { DBField: "WCDeclaration", DBTable: "workersaffidavit" },
    EstimatedCost: { DBField: "EstimatedCost", DBTable: "application" },
    InsuranceCoverage: { DBField: "InsuranceCoverage", DBTable: "application" },
    Insurance: { DBField: "Insurance", DBTable: "application" },
    InsuranceWaiver: { DBField: "InsuranceWaiver", DBTable: "application" },
    OwnerEmailAutoFill: { DBField: "OwnerEmail", DBTable: "application" },
    OwnerNameDeclare: { DBField: "OwnerName", DBTable: "application" },
    OwnerPhoneAutoFill: { DBField: "OwnerPhone", DBTable: "application" },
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
    SiteZip: {
        ExternalDataSourceType: "parcel-search-external-source",
        ExternalDataSourceActivityName: "Parcel Search",
        ExternalDataSourceFieldName: "PARCEL_SEARCH_ZIPCODE",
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
    DesignerStNum: { targetName: "DesignerAddress", label: "Address" },
    DesignerStName: { targetName: "DesignerAddress", label: "Address" },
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
        .replace(/^(SOwner|Owner|App|Mail|LCS|Plan|Site|Con|WC|JobSite|Designer)/, "")
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/[_-]+/g, " ")
        .trim() || String(name || "Field");
}

function detectTownFromUrl(url) {
    const m = String(url || "").match(/permiteyes\.online\/([a-z-]+)\//i);
    if (!m) return "Sandwich";
    return m[1].replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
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
    if (/^Designer/i.test(name)) {
        return "Designer Or Installer Information";
    }
    if (/^WC|^JobSite/i.test(name)) {
        return "Worker's Compensation Insurance Affidavit (M.G.L c. 152 § 25C(6))";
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

/** Extract compact, section-grouped raw form controls & static formattedtext blocks from the Playwright page. */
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
            if (/^(InsuranceWaiver|OwnerEmailAutoFill|CopySignedContract|OwnerNameDeclare|OwnerPhoneAutoFill)$/i.test(name) && el.closest("#OwnInsuranceDiv1, #OwnInsuranceDiv2")) {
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
            if (el.closest("#modelWindow, #AddNewRequestModal, #menu-highlighter, .md-checkbox, .md-radio, .portlet-title, table")) {
                return false;
            }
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

        const toIdentifier = (raw, fallback = "Field") =>
            String(raw || fallback)
                .replace(/\[\]$/, "")
                .replace(/[^a-zA-Z0-9]+([a-zA-Z0-9])/g, (_, ch) => ch.toUpperCase())
                .replace(/[^a-zA-Z0-9_]/g, "") || fallback;

        const humanizeText = (s) =>
            String(s || "Field").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim();

        const extractTableEntry = (tableEl, sectionName, usedTableNames) => {
            const rows = [];
            const usedEntityNames = new Set();
            let controlCount = 0;

            const trElements = Array.from(tableEl.querySelectorAll("tr")).filter(
                (tr) => tr.closest("table") === tableEl
            );

            for (const tr of trElements) {
                const cellEls = Array.from(tr.children).filter((c) => c.matches("th, td"));
                if (cellEls.length === 0) continue;

                const cells = [];
                let prevStaticText = "";
                let rowHasContent = false;

                for (const cell of cellEls) {
                    const controls = Array.from(cell.querySelectorAll("input, select, textarea")).filter((ctrl) => {
                        if (ctrl.closest("table") !== tableEl) return false;
                        const t = ctrl.tagName.toLowerCase() === "input" ? (ctrl.type || "text").toLowerCase() : ctrl.tagName.toLowerCase();
                        return !["hidden", "button", "submit", "reset"].includes(t);
                    });

                    if (controls.length === 0) {
                        const staticText = cleanText(cell.textContent).replace(/\*/g, "").trim();
                        if (staticText) rowHasContent = true;
                        prevStaticText = staticText;
                        cells.push({ StaticText: staticText, Entity: null });
                        continue;
                    }

                    const firstCtrl = controls[0];
                    const firstType = firstCtrl.tagName.toLowerCase() === "input"
                        ? (firstCtrl.type || "text").toLowerCase()
                        : firstCtrl.tagName.toLowerCase();
                    const cellLabelText = cleanText(cell.querySelector("label, .control-label")?.textContent).replace(/\*/g, "").trim();

                    const isRadioCellGroup = firstType === "radio" && controls.every(
                        (c) => (c.type || "").toLowerCase() === "radio" && c.name === firstCtrl.name
                    );
                    const controlsToEmit = isRadioCellGroup ? [firstCtrl] : controls;

                    for (const ctrl of controlsToEmit) {
                        controlCount++;
                        rowHasContent = true;
                        const rawType = ctrl.tagName.toLowerCase() === "input"
                            ? (ctrl.type || "text").toLowerCase()
                            : ctrl.tagName.toLowerCase();
                        const baseId = toIdentifier(ctrl.id || ctrl.name, `CellField${controlCount}`);
                        let entityName = baseId;
                        let suffix = 2;
                        while (usedEntityNames.has(entityName)) {
                            entityName = `${baseId}${suffix++}`;
                        }
                        usedEntityNames.add(entityName);

                        const ctrlLabel = getColumnScopedLabel(ctrl) || cellLabelText || prevStaticText || humanizeText(entityName);
                        const entityObj = {
                            name: entityName,
                            label: ctrlLabel,
                            htmlTag: ctrl.tagName.toLowerCase(),
                            htmlType: rawType,
                            required: isRequired(ctrl),
                            readOnly: Boolean(ctrl.readOnly),
                            isDatePicker: ctrl.classList.contains("date-picker") || undefined,
                            conditional: detectConditionalHint(ctrl),
                        };

                        if (isRadioCellGroup) {
                            entityObj.options = controls.map((r) => {
                                const lbl = getColumnScopedLabel(r) || r.value || "Option";
                                return { Label: lbl, Value: r.value || lbl };
                            });
                            entityObj.label = prevStaticText || entityName;
                        } else if (entityObj.htmlTag === "select") {
                            const opts = Array.from(ctrl.options)
                                .filter((o) => o.value !== "" && !/^-*select/i.test(cleanText(o.text)))
                                .map((o) => ({ Label: cleanText(o.text), Value: o.value }));
                            entityObj.optionsCount = opts.length;
                            if (opts.length > 0 && opts.length <= 25) entityObj.options = opts;
                        } else if (rawType === "checkbox") {
                            const optLabel = ctrlLabel || (ctrl.value && ctrl.value !== "on" ? ctrl.value : "Yes");
                            entityObj.options = [{ Label: optLabel, Value: optLabel }];
                        }

                        const keepInlineStaticText =
                            !["checkbox", "radio"].includes(rawType) && cellLabelText && controlsToEmit.length === 1;
                        cells.push({
                            StaticText: keepInlineStaticText ? cellLabelText : "",
                            Entity: entityObj,
                        });
                    }
                    prevStaticText = "";
                }

                if (rowHasContent) rows.push({ Cells: cells });
            }

            if (controlCount === 0 || rows.length === 0) return null;

            const captionText = cleanText(tableEl.querySelector("caption")?.textContent);
            const tableLabel = captionText || sectionName || "Table";
            const baseTableName = toIdentifier(tableLabel, "Form").replace(/Table$/i, "") + "Table";
            let tableName = baseTableName;
            let tIdx = 2;
            while (usedTableNames.has(tableName)) {
                tableName = `${baseTableName}${tIdx++}`;
            }
            usedTableNames.add(tableName);

            return {
                section: sectionName,
                label: tableLabel,
                htmlTag: "table",
                htmlType: "table",
                name: tableName,
                required: false,
                TableLayout: { Rows: rows },
                conditional: detectConditionalHint(tableEl),
            };
        };

        const nodes = Array.from(
            document.querySelectorAll(
                ".title-bg label > b, .title-bg .row > label:first-child, h1, h2, h3, h4, div, span, p, b, strong, .form-section, fieldset > legend, table, input, select, textarea"
            )
        );

        let currentSection = "Application Details";
        const extracted = [];
        const radioGroups = new Map();
        const checkboxGroups = new Map();
        const handledTables = new Set();
        const usedTableNames = new Set();
        const staticHints = {
            hasMunicipalPolicyText: false,
            hasWcSection: false,
            hasInsuranceCoverage: false,
            hasInsuranceWaiver: false,
            declarationHtml: "",
            wcDeclarationHtml: "",
            ownerAuthParagraphs: [],
            wcParagraphs: [],
        };

        // Capture instructional / declaration text blocks so FormattedText fields mirror the real page
        const formBodyText = cleanText(document.body?.innerText);
        staticHints.hasMunicipalPolicyText = /when by municipal policy/i.test(formBodyText);
        staticHints.hasWcSection = /workers compensation insurance affidavit/i.test(formBodyText);
        staticHints.hasInsuranceCoverage = /INSURANCE COVERAGE\s*:/i.test(formBodyText);
        staticHints.hasInsuranceWaiver = /OWNER'?S INSURANCE WAIVER\s*:/i.test(formBodyText);

        for (const el of nodes) {
            if (isSectionHeaderElement(el)) {
                currentSection = cleanText(el.textContent);
                continue;
            }

            if (el.matches("table")) {
                if (el.closest("#modelWindow, #AddNewRequestModal, #menu-highlighter, #NoSiteInfoDiv")) continue;
                const parentTable = el.parentElement?.closest("table");
                if (parentTable && handledTables.has(parentTable)) continue;
                const tableEntry = extractTableEntry(el, currentSection, usedTableNames);
                if (tableEntry) {
                    handledTables.add(el);
                    extracted.push(tableEntry);
                }
                continue;
            }

            if (!el.matches("input, select, textarea")) continue;
            if (el.closest("#modelWindow, #AddNewRequestModal, #menu-highlighter, #NoSiteInfoDiv")) continue;
            const ownerTable = el.closest("table");
            if (ownerTable && handledTables.has(ownerTable)) continue;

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
                    const groupLabel = cleanText(groupLabelEl?.textContent).replace(/\*/g, "").trim() || "";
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
                    const groupLabel = cleanText(groupLabelEl?.textContent).replace(/\*/g, "").trim() || "";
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
            staticHints,
        };
    });

    const mergedFields = [];
    const seenMerged = new Set();
    let seenSecondaryOwner = false;

    for (const rawField of raw.fields) {
        if (SKIP_FIELD_NAMES.has(rawField.name)) continue;
        // Inline OwnerAgent & WCAppName are represented via FormattedText fields with ${AppName} in sample.json
        if (/^(OwnerAgent|WCAppName)$/i.test(rawField.name)) continue;
        if (/^SOwner/i.test(rawField.name)) seenSecondaryOwner = true;

        const sectionName = inferSectionFromFieldName(rawField.name, normalizeSectionTitle(rawField.section));

        let effectiveName = rawField.name;
        if (effectiveName === "OwnerStName" && seenSecondaryOwner && seenMerged.has(`${sectionName}::OwnerAddress`)) {
            effectiveName = "SOwnerStNum";
        }

        const mergeRule = ADDRESS_PAIR_MERGE[effectiveName];
        if (mergeRule) {
            const mergeKey = `${sectionName}::${mergeRule.targetName}`;
            if (seenMerged.has(mergeKey)) continue;
            seenMerged.add(mergeKey);
            mergedFields.push({
                section: sectionName,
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
        staticHints: raw.staticHints,
        sections,
    };
}

/** Build a standard sample.json FormattedText field object. */
function makeFormattedTextField(name, label, htmlContent, opts = {}) {
    return {
        Label: label,
        Type: opts.pascalCaseType ? "FormattedText" : "formattedtext",
        Name: name,
        HTMLContent: htmlContent,
        Required: Boolean(opts.required),
        DBField: null,
        DBTable: null,
        Content: null,
        MinValue: 0,
        MinLength: 0,
        MatchedTemplateCode: name,
        Options: null,
        ConditionallyVisible: opts.ConditionallyVisible !== undefined ? opts.ConditionallyVisible : null,
        ConditionallyRequired: null,
        ChildFields: null,
        TableLayout: null,
    };
}

/** Normalize a single field object to match sample.json's exact schema keys. */
function normalizeSampleField(rawField, fallbackField = {}) {
    const rawName = rawField.Name || fallbackField.name || "Field";
    const rename = FIELD_RENAME_MAP[rawName];
    const name = rename?.Name || rawName;
    const inferredType = inferFieldType(fallbackField);
    const specializedTypes = new Set(["phone", "email", "date", "today", "currency", "calculated", "checkbox", "radio", "textarea", "dropdown", "table", "formattedtext", "FormattedText"]);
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
    } else if (name === "AppSameAsOwner") {
        label = "Applicant Same as Owner";
        options = [{ Label: "Yes", Value: "Yes" }];
    } else if (/^PoBox(1|2)?$/i.test(name)) {
        label = "PO Box";
        options = [{ Label: "PO Box", Value: "PO Box" }];
    } else if (name === "AuthorizeNoNA") {
        label = "N/A";
        options = [{ Label: "Not Applicable", Value: "Not Applicable" }];
    } else if (name === "MailAddSameAs" && Array.isArray(options)) {
        // In sample.json, MailAddSameAs option Value equals its display Label (e.g. "Project Location")
        options = options.map((o) => ({ Label: o.Label, Value: o.Label }));
    } else if (name === "WCNoEmployee") {
        label = "How Many Employees?";
    } else if (name === "AppNameDeclare") {
        label = "Applicant / Agent Name";
    } else if (name === "OwnerNameDeclare") {
        label = "I,";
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
        TableLayout: rawField.TableLayout ?? fallbackField.TableLayout ?? null,
        ...externalInfo,
    };

    if (type.toLowerCase() === "table" && (rawField.TableLayout || fallbackField.TableLayout)) {
        const rawLayout = rawField.TableLayout || fallbackField.TableLayout;
        const fallbackRows = fallbackField.TableLayout?.Rows || [];
        normalized.TableLayout = {
            Rows: (rawLayout.Rows || []).map((row, rIdx) => {
                const fbCells = fallbackRows[rIdx]?.Cells || [];
                return {
                    Cells: (row.Cells || []).map((cell, cIdx) => {
                        const fbCell = fbCells[cIdx] || {};
                        const entityRaw = cell.Entity ?? fbCell.Entity ?? null;
                        return {
                            StaticText: cell.StaticText !== undefined ? cell.StaticText : (fbCell.StaticText ?? ""),
                            Entity: entityRaw ? normalizeSampleField(entityRaw, fbCell.Entity || {}) : null,
                        };
                    }),
                };
            }),
        };
    }

    if (rawField.AllowEdit !== undefined) normalized.AllowEdit = Boolean(rawField.AllowEdit);
    else if (normalized.Type === "calculated") normalized.AllowEdit = true;
    if (Array.isArray(rawField.FormulaOutputs)) normalized.FormulaOutputs = rawField.FormulaOutputs;
    if (rawField.HelpText) normalized.HelpText = rawField.HelpText;
    if (rawField.HTMLContent) normalized.HTMLContent = rawField.HTMLContent;

    return normalized;
}

function inferFieldType(item = {}) {
    const name = item.name || "";
    const label = item.label || "";
    if (item.htmlTag === "table" || item.htmlType === "table") return "table";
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
    if (item.readOnly && /AutoFill|Declare|Total/i.test(name)) return "calculated";
    return "text";
}

/**
 * Enrich normalized sections with sample.json formulas (Same As Owner / MailAddSameAs / SiteCity & State /
 * JobSite / WC autofill), HelpText, ConditionallyRequired, and FormattedText fields/activities.
 */
function applySampleJsonLogic(sectionActivities, rawForm) {
    const town = detectTownFromUrl(rawForm.url);
    const hasFieldAnywhere = (name) => sectionActivities.some((a) => a.Fields?.some((f) => f.Name === name));
    const hasPoBox1 = hasFieldAnywhere("PoBox1");
    const hasPoBox2 = hasFieldAnywhere("PoBox2");
    const hasPoBox = hasFieldAnywhere("PoBox");
    const hasAppSameAsOwner = hasFieldAnywhere("AppSameAsOwner");

    const buildSameAsOwnerFormula = (checkboxName, ownerExpr, fallbackExpr) => [
        {
            Value: ownerExpr,
            Conditions: [{ Field: checkboxName, Operator: "CONTAINS", Value: "Yes" }],
        },
        { Value: fallbackExpr, IsOtherwise: true },
    ];

    const enriched = [];

    for (const act of sectionActivities) {
        let fields = [...act.Fields];
        const byName = new Map(fields.map((f) => [f.Name, f]));
        const actLower = act.ActivityName.toLowerCase();

        // 1. Site / Project Location: ensure SiteCity, SiteState, SiteZip with calculated defaults
        if (actLower === "site information" || actLower === "project location") {
            const addrIdx = fields.findIndex((f) => f.Name === "SiteAddress");
            const extraSiteFields = [];
            if (!byName.has("SiteCity")) {
                extraSiteFields.push(
                    normalizeSampleField({
                        Name: "SiteCity",
                        Label: "City",
                        Type: "calculated",
                        AllowEdit: true,
                        DBField: "",
                        DBTable: "",
                        FormulaOutputs: [{ Value: `"${town}"`, IsOtherwise: true }],
                    })
                );
            }
            if (!byName.has("SiteState")) {
                extraSiteFields.push(
                    normalizeSampleField({
                        Name: "SiteState",
                        Label: "State",
                        Type: "calculated",
                        AllowEdit: true,
                        DBField: "",
                        DBTable: "",
                        FormulaOutputs: [{ Value: '"MA"', IsOtherwise: true }],
                    })
                );
            }
            if (!byName.has("SiteZip")) {
                extraSiteFields.push(
                    normalizeSampleField({
                        Name: "SiteZip",
                        Label: "Zip",
                        Type: "text",
                        AllowEdit: true,
                        DBField: "",
                        DBTable: "",
                    })
                );
            }
            if (extraSiteFields.length > 0) {
                fields.splice(addrIdx >= 0 ? addrIdx + 1 : 0, 0, ...extraSiteFields);
            }
        }

        // 2. Owner Information: PoBox1 visibility
        if (hasPoBox1) {
            for (const f of fields) {
                if (f.Name === "PoBoxNumber1") {
                    f.Required = true;
                    f.ConditionallyVisible = [{ Field: "PoBox1", Operator: "EXISTS", Value: "PO Box" }];
                } else if (f.Name === "OwnerAddress") {
                    f.ConditionallyVisible = [{ Field: "PoBox1", Operator: "NOT_EXISTS", Value: "PO Box" }];
                }
            }
        }

        // 3. Applicant Information: AppSameAsOwner FormulaOutputs + PoBox2 visibility
        if (hasAppSameAsOwner && actLower.includes("applicant")) {
            const appFormulaMap = {
                AppName: { owner: "${OwnerName}", fallback: " ${APPLICANT_FULL_NAME}", calc: true },
                ApplicantAddress: { owner: "${OwnerAddress}", fallback: "${APPLICANT_STREET_ADDRESS}", calc: true },
                AppCity: { owner: "${OwnerCity}", fallback: "${APPLICANT_CITY}", calc: true },
                AppState: { owner: "${OwnerState}", fallback: "${APPLICANT_STATE}", calc: true },
                AppZip: { owner: "${OwnerZip}", fallback: "${APPLICANT_ZIP}", calc: false },
                AppPhone: { owner: "${OwnerPhone}", fallback: "${APPLICANT_PHONE_NUMBER}", calc: true },
                AppEmail: { owner: "${OwnerEmail}", fallback: "${APPLICANT_EMAIL_ADDRESS}", calc: true },
            };
            for (const f of fields) {
                const cfg = appFormulaMap[f.Name];
                if (cfg) {
                    if (cfg.calc) f.Type = "calculated";
                    f.AllowEdit = true;
                    f.FormulaOutputs = buildSameAsOwnerFormula("AppSameAsOwner", cfg.owner, cfg.fallback);
                }
                if (hasPoBox2 && f.Name === "PoBoxNumber2") {
                    f.Required = true;
                    f.ConditionallyVisible = [{ Field: "PoBox2", Operator: "EXISTS", Value: "PO Box" }];
                } else if (hasPoBox2 && f.Name === "ApplicantAddress") {
                    f.ConditionallyVisible = [{ Field: "PoBox2", Operator: "NOT_EXISTS", Value: "PO Box" }];
                }
            }
        }

        // 4. Mailing Address: MailAddSameAs FormulaOutputs + PoBox visibility
        const mailSelect = byName.get("MailAddSameAs");
        if (mailSelect) {
            const optLabels = (mailSelect.Options || []).map((o) => o.Label);
            const siteLabel = optLabels.find((l) => /site|location/i.test(l)) || "Project Location";
            const ownerLabel = optLabels.find((l) => /owner/i.test(l)) || "Owner Information";
            const appLabel = optLabels.find((l) => /applicant/i.test(l)) || "Applicant Information";

            const makeMailFormula = (siteExpr, ownerExpr, appExpr) => [
                { Value: siteExpr, Conditions: [{ Field: "MailAddSameAs", Operator: "EQUALS", Value: siteLabel }] },
                { Value: ownerExpr, Conditions: [{ Field: "MailAddSameAs", Operator: "EQUALS", Value: ownerLabel }] },
                { Value: appExpr, Conditions: [{ Field: "MailAddSameAs", Operator: "EQUALS", Value: appLabel }] },
                { IsOtherwise: true },
            ];

            const mailMap = {
                MailingAddress: { expr: ["${SiteAddress}", "${OwnerAddress}", "${ApplicantAddress}"], calc: true },
                MailCity: { expr: ["${SiteCity}", "${OwnerCity}", "${AppCity}"], calc: true },
                MailState: { expr: ["${SiteState}", "${OwnerState}", "${AppState}"], calc: true },
                MailZip: { expr: ["${SiteZip}", "${OwnerZip}", "${AppZip}"], calc: false },
            };
            for (const f of fields) {
                const cfg = mailMap[f.Name];
                if (cfg) {
                    if (cfg.calc) f.Type = "calculated";
                    f.AllowEdit = true;
                    f.FormulaOutputs = makeMailFormula(...cfg.expr);
                }
                if (hasPoBox && f.Name === "PoBoxNumber") {
                    f.Required = true;
                    f.ConditionallyVisible = [{ Field: "PoBox", Operator: "EXISTS", Value: "PO Box" }];
                } else if (hasPoBox && f.Name === "MailingAddress") {
                    f.ConditionallyVisible = [{ Field: "PoBox", Operator: "NOT_EXISTS", Value: "PO Box" }];
                }
            }
        }

        // 5. Planner Information: PlanSameAsOwner FormulaOutputs if present
        if (byName.has("PlanSameAsOwner")) {
            const planMap = {
                PlanName: { owner: "${OwnerName}", fallback: "" },
                PlanAddress: { owner: "${OwnerAddress}", fallback: "" },
                PlanCity: { owner: "${OwnerCity}", fallback: "" },
                PlanState: { owner: "${OwnerState}", fallback: "" },
                PlanZip: { owner: "${OwnerZip}", fallback: "" },
                PlanPhone: { owner: "${OwnerPhone}", fallback: "" },
                PlanEmail: { owner: "${OwnerEmail}", fallback: "" },
            };
            for (const f of fields) {
                const cfg = planMap[f.Name];
                if (cfg) {
                    f.Type = "calculated";
                    f.AllowEdit = true;
                    f.FormulaOutputs = buildSameAsOwnerFormula("PlanSameAsOwner", cfg.owner, cfg.fallback);
                }
            }
        }

        // 6. Work Details: AuthorizeNo conditional + PermitConjunction HelpText
        for (const f of fields) {
            if (f.Name === "AuthorizeNo") {
                f.Required = true;
                f.ConditionallyVisible = [{ Field: "AuthorizeNoNA", Operator: "NOT_EXISTS", Value: "Not Applicable" }];
            } else if (f.Name === "PermitConjunction" && !f.HelpText) {
                f.HelpText = "Is this permit in conjunction with a building permit?";
            }
        }

        // 7. Worker's Compensation: Formulas + FormattedText sections matching sample.json
        if (actLower.includes("worker's compensation") || actLower.includes("workers compensation")) {
            const wcFormulaMap = {
                WCName: { expr: "${APPLICANT_FULL_NAME}", calc: true },
                WCAddress: { expr: "${APPLICANT_STREET_ADDRESS}", calc: true },
                WCCity: { expr: "${APPLICANT_CITY}", calc: true },
                WCState: { expr: "${APPLICANT_STATE}", calc: true },
                WCPhone: { expr: "${APPLICANT_PHONE_NUMBER}", calc: true },
                JobSiteAddress: { expr: "${SiteAddress}", calc: true },
                JobSiteCity: { expr: "${SiteCity}", calc: true },
                JobSiteState: { expr: "${SiteState}", calc: true },
                JobSiteZip: { expr: "${SiteZip}", calc: false },
            };
            for (const f of fields) {
                const cfg = wcFormulaMap[f.Name];
                if (cfg) {
                    if (cfg.calc) f.Type = "calculated";
                    f.AllowEdit = true;
                    f.FormulaOutputs = [{ Value: cfg.expr, IsOtherwise: true }];
                }
                if (f.Name === "WCCategory") f.Label = "Employer Status";
                if (f.Name === "WCNoEmployee") {
                    const catOpt = byName.get("WCCategory")?.Options?.[0]?.Value || "1";
                    f.ConditionallyVisible = [{ Field: "WCCategory", Operator: "IS", Value: catOpt }];
                }
            }

            if (!byName.has("WorkLabel")) {
                fields.unshift(
                    makeFormattedTextField(
                        "WorkLabel",
                        "Workers Comp Text",
                        "<p>Workers Compensation Insurance affidavit must be completed and submitted with this application. Failure to provide this affidavit will result in the denial of the issuance of the building permit.</p><p>Worker's Compensation Insurance affidavit: Builders/Contractors/Electricians/Plumber</p><p>TO BE FILED WITH THE PERMITTING AUTHORITY</p><p><h3>Applicant Information:</h3></p>",
                        { ConditionallyVisible: [] }
                    )
                );
            }
            const jobAddrIdx = fields.findIndex((f) => f.Name === "JobSiteAddress");
            if (jobAddrIdx >= 0 && !byName.has("JobSiteLabel")) {
                fields.splice(
                    jobAddrIdx,
                    0,
                    makeFormattedTextField("JobSiteLabel", "Job Site Address", "<p>Job Site Address</p>", {
                        pascalCaseType: true,
                    })
                );
            }
            const wcPhoneIdx = fields.findIndex((f) => f.Name === "WCAppPhone");
            if (wcPhoneIdx >= 0 && !byName.has("DeclarationTextWorkersComp")) {
                fields.splice(
                    wcPhoneIdx,
                    0,
                    makeFormattedTextField(
                        "DeclarationTextWorkersComp",
                        "Declaration Text",
                        "I, ${AppName}, do hereby certify under the pains and penalties of perjury that the information provided above is true and correct.",
                        { pascalCaseType: true }
                    )
                );
            }
            const wcDeclIdx = fields.findIndex((f) => f.Name === "WCDeclaration");
            if (wcDeclIdx >= 0 && !byName.has("ApplicationInstructions")) {
                fields.splice(
                    wcDeclIdx,
                    0,
                    makeFormattedTextField(
                        "ApplicationInstructions",
                        "Instructions.",
                        "<p>I have read the Worker's Compensation Affidavit instructions and agree.</p>"
                    )
                );
            }
        }

        // 8. Estimated Cost: EstimatedValuePolicyText FormattedText
        if (actLower === "estimated cost" && rawForm.staticHints?.hasMunicipalPolicyText && !byName.has("EstimatedValuePolicyText")) {
            fields.push(
                makeFormattedTextField(
                    "EstimatedValuePolicyText",
                    "When by municipal policy.",
                    "<p>(When by municipal policy.)</p>"
                )
            );
        }

        // 9. Owner's Insurance/Authorization & Property Owner Authorization
        const hasInsuranceCov = byName.has("InsuranceCoverage");
        const waiverField = byName.get("InsuranceWaiver");
        if (hasInsuranceCov || waiverField) {
            const agentVal =
                waiverField?.Options?.find((o) => /agent/i.test(o.Value))?.Value || "Agent";
            const notCovCond = hasInsuranceCov
                ? [{ Field: "InsuranceCoverage", Operator: "IS_NOT", Value: "Yes" }]
                : null;

            for (const f of fields) {
                if (f.Name === "InsuranceCoverage") {
                    f.HelpText = f.HelpText || "I have a current liability insurance policy or its substantial equivalent which meets the requirements of MGL Ch. 142.";
                } else if (f.Name === "Insurance") {
                    f.HelpText = f.HelpText || "Please indicate the type coverage by checking the appropriate box.";
                    f.ConditionallyVisible = [{ Field: "InsuranceCoverage", Operator: "IS", Value: "Yes" }];
                } else if (f.Name === "InsuranceWaiver") {
                    f.HelpText = f.HelpText || "I am aware that the licensee does not have the insurance coverage required by Chapter 142 of the Massachusetts General Laws, and that my signature on this permit application waives this requirement.";
                    if (notCovCond) f.ConditionallyVisible = notCovCond;
                } else if (f.Name === "OwnerNameDeclare") {
                    f.Type = "calculated";
                    f.FormulaOutputs = [{ Value: "${OwnerName}", IsOtherwise: true }];
                } else if (f.Name === "OwnerEmailAutoFill") {
                    f.Type = "calculated";
                    f.AllowEdit = true;
                    f.FormulaOutputs = [{ Value: "${OwnerEmail}", IsOtherwise: true }];
                    f.ConditionallyRequired = [{ Field: "InsuranceWaiver", Operator: "IS", Value: agentVal }];
                    if (notCovCond) f.ConditionallyVisible = notCovCond;
                } else if (f.Name === "OwnerPhoneAutoFill") {
                    f.Type = "calculated";
                    f.FormulaOutputs = [{ Value: "${OwnerPhone}", IsOtherwise: true }];
                }
            }

            if (hasInsuranceCov && !byName.has("InsuranceLabel")) {
                fields.unshift(
                    makeFormattedTextField("InsuranceLabel", "Insurance Coverage", "<p><h3>Insurance Coverage</h3></p>")
                );
            }
            if (waiverField && hasInsuranceCov && !byName.has("OwnersLabel")) {
                const idx = fields.findIndex((f) => f.Name === "InsuranceWaiver");
                fields.splice(
                    idx >= 0 ? idx : fields.length,
                    0,
                    makeFormattedTextField("OwnersLabel", "Owner's Insurance waiver", "<p><h3>Owner's Insurance waiver</h3></p>", {
                        ConditionallyVisible: notCovCond,
                    })
                );
            }
        }

        // 10. Declaration: DeclarationText + Declaration + DeclarationDate + ThankYouText
        if (actLower === "declaration") {
            if (!byName.has("DeclarationText")) {
                fields.unshift(
                    makeFormattedTextField(
                        "DeclarationText",
                        "Declaration Text",
                        "I, ${AppName}, as Owner/Authorized Agent hereby declare that the statements and information on the foregoing application are true and accurate, to the best of my knowledge and belief. Signed under the pains and penalties of perjury.<br/><b>I do hereby certify under the pains & penalties of perjury that the information provided above is true and correct.</b>",
                        { pascalCaseType: true }
                    )
                );
            }
            if (!byName.has("ThankYouText")) {
                fields.push(
                    makeFormattedTextField(
                        "ThankYouText",
                        "Thank You text",
                        "<p>Thank You!</p><p>When you hit <b><i>SUBMIT/NEXT</i></b>&nbsp; below, your Preliminary Application will be successfully submitted.</p><p>This <b>DOES NOT MEAN</b> that you have an Approved Permit.</p><p>Following review by an inspector, and if everything is in order, you will receive an email indicating you can log back into your account and pay online for your permit using a credit card or by entering your checking account information.</p><p>We do attempt to review permit applications as soon as possible.</p><p>Thank you for your patience.</p>",
                        { pascalCaseType: true }
                    )
                );
            }
        }

        enriched.push({ ActivityName: act.ActivityName, Fields: fields });

        // Insert "Instructions for Sharing" FormattedText Activity after Authorization when InsuranceWaiver exists
        if ((waiverField || hasInsuranceCov) && byName.has("OwnerEmailAutoFill")) {
            enriched.push({
                ActivityName: "Instructions for Sharing",
                Fields: [
                    makeFormattedTextField(
                        "ShareWithHOText",
                        "Share with Homeowner",
                        "<p>When you click next, an email will be sent to the homeowner. Please share the application with the homeowner by selecting Share in the upper right corner.</p>"
                    ),
                ],
                _isSharingStep: true,
                _agentValue: waiverField?.Options?.find((o) => /agent/i.test(o.Value))?.Value || "Agent",
            });
        }
    }

    return enriched;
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

/** Assemble the full sample.json workflow envelope from section activities and conditional routes. */
function buildWorkflowEnvelope(rawForm, sectionActivities, template, options = {}) {
    const permitLabel = options.permitName || rawForm.heading || rawForm.title || "Permit";
    const department =
        options.department ||
        (/\/building\//i.test(rawForm.url) ? "Building" : template.Department);

    const backOfficeActivities = options.backOffice
        ? buildBackOfficeWorkflowActivities(options.backOffice, {
              permitLabel,
              department,
              town: detectTownFromUrl(rawForm.url),
              completeActivityName: template.completeActivity.ActivityName,
          })
        : [];

    const postIntakeTarget =
        backOfficeActivities[0]?.ActivityName || template.completeActivity.ActivityName;
    const firstSectionName = sectionActivities[0]?.ActivityName || postIntakeTarget;

    const activitiesWithRoutes = sectionActivities.map((sec, idx) => {
        const nextSec = sectionActivities[idx + 1];
        const nextName = nextSec?.ActivityName || postIntakeTarget;
        let routes;

        if (nextSec?._isSharingStep) {
            const afterSharing = sectionActivities[idx + 2]?.ActivityName || postIntakeTarget;
            routes = [
                {
                    Name: "Email Owner Confirmation or Not",
                    ToActivity: nextSec.ActivityName,
                    RouteActivity: "Email Owner Confirmation or Not Decision",
                    Conditions: [
                        { Field: "InsuranceWaiver", Operator: "IS", Value: nextSec._agentValue || "Agent" },
                    ],
                },
                {
                    Name: "Otherwise",
                    ToActivity: afterSharing,
                    RouteActivity: "Email Owner Confirmation or Not Decision",
                    IsOtherwise: true,
                },
            ];
        } else {
            routes = [{ Name: "Continue", ToActivity: nextName, Conditions: [] }];
        }

        return {
            ActivityName: sec.ActivityName,
            Fields: sec.Fields,
            Routes: routes,
        };
    });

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
            ...backOfficeActivities,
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

function toUpperUnderscoreKey(text) {
    return String(text || "ITEM")
        .toUpperCase()
        .replace(/[^A-Z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "") || "ITEM";
}

function toPascalIdentifier(text, prefix = "") {
    const pascal = String(text || "Item")
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase())
        .replace(/[^a-zA-Z0-9]/g, "")
        .replace(/^[a-z]/, (c) => c.toUpperCase());
    return `${prefix}${pascal || "Item"}`;
}

function parseFeeRate(description) {
    const match = String(description || "").match(/\$\s*([\d,]+(?:\.\d+)?)/);
    if (!match) return 0;
    const num = Number(match[1].replace(/,/g, ""));
    return Number.isFinite(num) ? num : 0;
}

/** Build Sign-off List, per-department Sign-off / Email / Failed activities, Sign-off Approval, and Denied activities. */
function buildSignOffActivities(signOffDepts, footerName, nextActivityName, includeDeniedNodes) {
    if (!Array.isArray(signOffDepts) || signOffDepts.length === 0) return [];

    const cleanDepts = Array.from(new Set(signOffDepts.map((d) => String(d).trim()).filter(Boolean)));
    const options = [
        ...cleanDepts.map((d) => ({ Label: d, Value: d })),
        { Label: "Not Applicable", Value: "Not Applicable" },
    ];

    const listActivity = {
        ActivityName: "Sign-off List",
        Category: "Sign-off",
        RoleName: "Building Staff - No Payment",
        Fields: [
            {
                Label: "Sign-off List",
                Type: "checkbox",
                Name: "AssignSignOff",
                Required: true,
                DBField: null,
                DBTable: null,
                Content: null,
                MinValue: 0,
                MinLength: 0,
                MatchedTemplateCode: "AssignSignOff",
                Options: options,
                ConditionallyVisible: null,
                ConditionallyRequired: null,
                ChildFields: null,
                TableLayout: null,
            },
            {
                Label: "Date Assigned",
                Type: "today",
                AllowEdit: false,
                Name: "DateSignoffAssigned",
                Required: false,
                DBField: null,
                DBTable: null,
                Content: null,
                MinValue: 0,
                MinLength: 0,
                MatchedTemplateCode: "DateSignoffAssigned",
                Options: null,
                ConditionallyVisible: null,
                ConditionallyRequired: null,
                ChildFields: null,
                TableLayout: null,
            },
        ],
        Routes: [
            ...cleanDepts.map((dept) => ({
                Name: `${dept} Email Route`,
                ToActivity: `${dept} Sign-off Email`,
                Conditions: [{ Field: "AssignSignOff", Operator: "CONTAINS", Value: dept }],
            })),
            {
                Name: "Route to Sign-off Approval",
                ToActivity: "Sign-off Approval",
                IsOtherwise: true,
                Conditions: [],
            },
        ],
    };

    const deptActivities = [];
    for (const dept of cleanDepts) {
        const decisionKey = `${toUpperUnderscoreKey(dept)}_SIGN_OFF_DECISION`;
        const codeId = `${toPascalIdentifier(dept)}FailedText`;

        deptActivities.push({
            ActivityName: `${dept} Sign-off Email`,
            Type: "email",
            Description: `Send sign-off request email to ${dept} reviewers`,
            RoleRecipients: [`${dept} Sign-off`],
            To: [],
            CC: [],
            BCC: [],
            Subject: "Sign-off Required (${WORKFLOW_NAME})",
            Body: "<p>The Building Department has received a request for a permit. Please click the link below to review this application.</p>",
            EmailFooterName: footerName,
            Routes: [{ Name: `${dept} Sign-off Route`, ToActivity: `${dept} Sign-off`, Conditions: [] }],
        });

        deptActivities.push({
            ActivityName: `${dept} Sign-off`,
            Category: "Sign-off",
            Type: "signoff",
            RoleName: `${dept} Sign-off`,
            Fields: [],
            Routes: [
                {
                    Name: `Route to ${dept} Sign-off Failed (Disapproved)`,
                    ToActivity: `${dept} Sign-off Failed`,
                    RouteActivity: `${dept} Sign-off Condition`,
                    ConditionMatch: "Any",
                    Conditions: [
                        { Field: decisionKey, Operator: "CONTAINS", Value: "2" },
                        { Field: decisionKey, Operator: "CONTAINS", Value: "5" },
                    ],
                },
                {
                    Name: "Route to Sign-offs Complete Email",
                    ToActivity: "Sign-offs Complete Email",
                    RouteActivity: `${dept} Sign-off Condition`,
                    IsOtherwise: true,
                    Conditions: [],
                },
            ],
        });

        deptActivities.push({
            ActivityName: `${dept} Sign-off Failed`,
            Category: "Sign-off",
            RoleName: `${dept} Sign-off`,
            Fields: [
                makeFormattedTextField(
                    codeId,
                    "failedtext",
                    "<p>The sign-off has been set as &ldquo;Disapproved&rdquo; or &ldquo;Incomplete&rdquo;. When it has been set as &ldquo;Approved&rdquo;, &ldquo;Approved with Condition&rdquo;, or &ldquo;Not Applicable&rdquo; the application will be able to continue to be processed.</p><p>Click &quot;SUBMIT&quot; to provide another sign-off.</p>"
                ),
            ],
            Routes: [{ Name: `Route to ${dept} Sign-off`, ToActivity: `${dept} Sign-off`, Conditions: [] }],
        });
    }

    const completeEmail = {
        ActivityName: "Sign-offs Complete Email",
        Type: "email",
        Description: "Sign-off review completion notification",
        RoleRecipients: ["Building Staff - No Payment"],
        Category: "Sign-off",
        EmailFooterName: footerName,
        To: [],
        CC: [],
        BCC: [],
        Subject: "Review Complete",
        Body: "<p>Please log into GeoPermits to verify all department reviews are complete.</p><p>The following departments have completed their Sign-offs: </p><p>${AssignSignOff}</p>",
        Routes: [{ Name: "Route to Sign-off Approval", ToActivity: "Sign-off Approval" }],
        Fields: [],
    };

    const approval = {
        ActivityName: "Sign-off Approval",
        Category: "Sign-off",
        RoleName: "Building Staff - No Payment",
        Fields: [
            {
                Label: "All Sign-offs Approved",
                Type: "radio",
                Name: "SignOffApproval",
                Required: true,
                HelpText: "Select Yes if all sign-offs are Approved or N/A",
                DBField: null,
                DBTable: null,
                Content: null,
                MinValue: 0,
                MinLength: 0,
                MatchedTemplateCode: "SignOffApproval",
                Options: [
                    { Label: "Yes", Value: "Yes" },
                    { Label: "No", Value: "No" },
                ],
                ConditionallyVisible: null,
                ConditionallyRequired: null,
                ChildFields: null,
                TableLayout: null,
            },
        ],
        Routes: [
            {
                Name: `Route to ${nextActivityName}`,
                ToActivity: nextActivityName,
                RouteActivity: "Sign-offs Approved or Not",
                Conditions: [{ Field: "SignOffApproval", Operator: "IS", Value: "Yes" }],
            },
            {
                Name: "Route to Denied Email",
                ToActivity: "Denied Email",
                RouteActivity: "Sign-offs Approved or Not",
                IsOtherwise: true,
            },
        ],
    };

    const result = [listActivity, ...deptActivities, completeEmail, approval];
    if (includeDeniedNodes) {
        result.push(...buildDeniedActivities(footerName));
    }
    return result;
}

function buildDeniedActivities(footerName) {
    return [
        {
            ActivityName: "Denied Email",
            Type: "email",
            Description: "Send email notification when application is denied",
            RoleRecipients: [],
            To: [],
            CC: [],
            BCC: [],
            Subject: "Application Denied",
            Body: "<p>Your Application has been Denied.</p>",
            EmailFooterName: footerName,
            SendEmailToApplicant: true,
            Routes: [{ Name: "Go to Denied", ToActivity: "Denied", Conditions: [] }],
        },
        {
            ActivityName: "Denied",
            Type: "End",
            Description: "",
            Reason: "Rejected",
            AutoSubmit: true,
        },
    ];
}

/** Build Set Fee (with FeeTable + FeeTotal), Fee required, Calculated Fee Email, and Payment activities. */
function buildFeeActivities(feeItems, department, footerName, nextActivityName) {
    if (!Array.isArray(feeItems) || feeItems.length === 0) return [];

    const rows = [
        {
            Cells: [
                { StaticText: "Title", Entity: null },
                { StaticText: "Value", Entity: null },
                { StaticText: "Description", Entity: null },
                { StaticText: "Total", Entity: null },
            ],
        },
    ];

    let lastGroup = "";
    const usedKeys = new Set();
    const totalTerms = [];

    for (const item of feeItems) {
        if (item.groupHeader && item.groupHeader !== lastGroup) {
            lastGroup = item.groupHeader;
            rows.push({
                Cells: [{ StaticText: lastGroup, Entity: null, ColSpan: 4 }],
            });
        }

        const baseKey = toPascalIdentifier(`${item.groupHeader || ""}_${item.title}`);
        let itemKey = baseKey;
        let idx = 2;
        while (usedKeys.has(itemKey)) itemKey = `${baseKey}${idx++}`;
        usedKeys.add(itemKey);

        const valName = `${itemKey}Val`;
        const totalName = `${itemKey}Total`;
        const rate = item.rate ?? parseFeeRate(item.description);
        const isCheckbox = item.inputType === "checkbox";

        const valEntity = isCheckbox
            ? {
                  Name: valName,
                  Label: " ",
                  MatchedTemplateCode: valName,
                  Type: "checkbox",
                  Required: false,
                  Options: [{ Label: item.title, Value: item.title }],
              }
            : {
                  Name: valName,
                  Label: "Value",
                  MatchedTemplateCode: valName,
                  Type: "number",
                  Required: false,
                  MinValue: 0,
              };

        const totalEntity = {
            Name: totalName,
            Label: `${item.title.slice(0, 28)} Total`,
            MatchedTemplateCode: totalName,
            Type: "calculated",
            OutputFormat: "Number",
            Required: false,
            FeeType: isCheckbox ? "fixed" : "Advanced",
            FormulaOutputs: [
                isCheckbox
                    ? {
                          Value: String(rate),
                          Conditions: [{ Field: valName, Operator: "EXISTS", Value: "" }],
                      }
                    : {
                          Value: `\${${valName}} * ${rate}`,
                          Conditions: [{ Field: valName, Operator: "GREATER_THAN", Value: "0" }],
                      },
                { Value: "0", IsOtherwise: true },
            ],
        };

        totalTerms.push(`\${${totalName}}`);
        rows.push({
            Cells: [
                { StaticText: item.title },
                { StaticText: "", Entity: valEntity },
                { StaticText: item.description || `$${rate.toFixed(2)}` },
                { StaticText: "", Entity: totalEntity },
            ],
        });
    }

    const totalFormula = totalTerms.length > 0 ? totalTerms.join(" + ") : "0";

    return [
        {
            ActivityName: "Set Fee",
            Category: "Pay Fee",
            Type: "form",
            RoleName: "Building Staff - Payment",
            Description: "Configure fees before payment",
            Fields: [
                {
                    Name: "FeeTable",
                    Label: "Fee Details",
                    Type: "table",
                    Required: false,
                    TableLayout: { Rows: rows },
                },
                {
                    Name: "FeeTotal",
                    Label: "Fee Total",
                    MatchedTemplateCode: "FeeTotal",
                    Type: "fee",
                    FeeRecipient: department,
                    FeeRecipientMode: "FromList",
                    PaymentAccountName: "UniBank",
                    AllowEdit: true,
                    Required: true,
                    FormulaOutputs: [{ Value: totalFormula, IsOtherwise: true }],
                },
            ],
            Routes: [
                {
                    Name: "Continue",
                    ToActivity: "Fee required",
                    RouteActivity: "Fee Set or Not",
                    Conditions: [
                        { Field: "FeeTotal", Operator: "LESS_THAN", Value: "0.01" },
                        { Field: "FeeTotal", Operator: "EXISTS", Value: "" },
                    ],
                },
                {
                    Name: "Continue to Calculated Fee Email",
                    ToActivity: "Calculated Fee Email",
                    IsOtherwise: true,
                    RouteActivity: "Fee Set or Not",
                },
            ],
        },
        {
            ActivityName: "Calculated Fee Email",
            Category: "Pay Fee",
            Type: "email",
            SendEmailToApplicant: true,
            Subject: `Fee Payment Notice from ${department} Department`,
            Body: "<p>Hi ${AppName},</p><p>Fee for your application has been calculated. You can now login to your account and pay the fee.</p><p>Fee: ${TOTAL_FEES}</p>",
            EmailFooterName: footerName,
            Routes: [{ Name: "Continue to Payment", ToActivity: "Payment", Conditions: [] }],
        },
        {
            ActivityName: "Payment",
            Type: "payment",
            Category: "Pay Fee",
            AutoContinue: true,
            AllowMultiplePayments: true,
            Description: "Collect application fees",
            Fields: [],
            Routes: [{ Name: "Payment Complete", ToActivity: nextActivityName, Conditions: [] }],
        },
        {
            ActivityName: "Fee required",
            RoleName: "Building Staff - Payment",
            Category: "Pay Fee",
            Fields: [
                makeFormattedTextField(
                    "FeeReqText",
                    "Fee Required Text",
                    "<p>You must select a fee to continue with this application.</p>",
                    { pascalCaseType: true }
                ),
            ],
            Routes: [{ Name: "Continue", ToActivity: "Set Fee", Conditions: [] }],
        },
    ];
}

/** Build Assign Inspector, Issue Permit, Generate Application Number, Print Template, and Permit Issued Email. */
function buildIssuePermitActivities(issueData, permitLabel, footerName, nextActivityName, includeDeniedNodes) {
    if (!issueData) return [];

    const printActivityName = `${permitLabel} Permit`;
    const inspectorOpts = (issueData.inspectors || []).map((name) => ({ Label: name, Value: name }));
    const prefix = issueData.permitPrefix || `${permitLabel.slice(0, 1).toUpperCase()}-`;
    const numberPrefixCriteria = JSON.stringify([
        {
            Value: `"${prefix}" & RIGHT(\${CURRENT_YEAR},2) & "-"`,
            IsOtherwise: true,
            Group: { Conditions: [] },
        },
    ]);

    const printHtml = issueData.printHtml ||
        `<html><body><h2>${permitLabel} Permit</h2><p>Permit No: \${GENERATED_APPLICATION_NUMBER}</p><p>Address: \${SiteAddress}</p><p>Owner: \${OwnerName}</p><p>Applicant: \${AppName}</p><p>Issued On: \${PermitIssueDate}</p></body></html>`;

    const activities = [
        {
            ActivityName: "Assign Inspector (Optional)",
            Type: "optional-complete",
            RoleName: "Building Staff - No Payment",
            Category: "Inspections",
            HelpText: null,
            VisibleToApplicant: false,
            Routes: [{ Name: "Route Assign Inspector (Optional)", ToActivity: "Assign Inspector", Conditions: [] }],
        },
        {
            ActivityName: "Assign Inspector",
            Category: "Inspections",
            Type: "form",
            RoleName: "Building Staff - No Payment",
            Description: "Assign Inspectors",
            VisibleToApplicant: false,
            Fields: [
                {
                    Name: "AssignedInspector",
                    Label: "Assign Inspector",
                    Type: "dropdown",
                    Required: false,
                    CustomListName: `Inspectors - ${permitLabel}`,
                    MatchedTemplateCode: "AssignedInspector",
                    ...(inspectorOpts.length > 0 ? { Options: inspectorOpts } : {}),
                },
            ],
            Routes: [{ Name: "Continue", ToActivity: "Issue Permit", Conditions: [] }],
        },
        {
            ActivityName: "Issue Permit",
            Type: "form",
            RoleName: "Building Staff - No Payment",
            Category: "Issue Permit",
            Fields: [
                {
                    Label: "Issue Date",
                    Type: "issue-date",
                    Name: "PermitIssueDate",
                    Required: true,
                    DBField: null,
                    DBTable: null,
                    Content: null,
                    MinValue: 0,
                    MinLength: 0,
                    MatchedTemplateCode: "PermitIssueDate",
                    Options: null,
                    ConditionallyVisible: null,
                    ConditionallyRequired: null,
                    ChildFields: null,
                    FormulaOutputs: [{ Value: "TODAY()", IsOtherwise: true }],
                    TableLayout: null,
                },
                {
                    Label: "Issue Permit or Deny",
                    Type: "radio",
                    Name: "IssuePermitOrNot",
                    Required: true,
                    DBField: "",
                    DBTable: "",
                    Content: null,
                    MinValue: 0,
                    MinLength: 0,
                    MatchedTemplateCode: "IssuePermitOrNot",
                    Options: [
                        { Label: "Issue Permit", Value: "Issue Permit" },
                        { Label: "Deny", Value: "Deny" },
                    ],
                    ConditionallyVisible: null,
                    ConditionallyRequired: null,
                    ChildFields: null,
                    TableLayout: null,
                },
                {
                    Label: "Who is issuing the Permit",
                    Type: "dropdown",
                    Name: "PermitIssuer",
                    Required: true,
                    DBField: "",
                    DBTable: "",
                    Content: null,
                    MinValue: 0,
                    MinLength: 0,
                    MatchedTemplateCode: "PermitIssuer",
                    CustomListName: "Issue Permit Building",
                    ConditionallyVisible: [{ Field: "IssuePermitOrNot", Operator: "IS", Value: "Issue Permit" }],
                    ConditionallyRequired: null,
                    ChildFields: null,
                    TableLayout: null,
                },
            ],
            Routes: [
                {
                    Name: "Generate Permit",
                    ToActivity: "Generate Application Number",
                    RouteActivity: "Issue Permit or Not",
                    Conditions: [{ Field: "IssuePermitOrNot", Operator: "IS", Value: "Issue Permit" }],
                },
                {
                    Name: "Otherwise",
                    ToActivity: "Denied Email",
                    RouteActivity: "Issue Permit or Not",
                    IsOtherwise: true,
                },
            ],
        },
        {
            ActivityName: "Generate Application Number",
            Category: "Issue Permit",
            Type: "generate-application-number",
            NumberPrefixCriteria: numberPrefixCriteria,
            Routes: [{ Name: `Continue to ${printActivityName}`, ToActivity: printActivityName, Conditions: [] }],
        },
        {
            ActivityName: printActivityName,
            Type: "printtemplate",
            RoleName: "Building Staff - No Payment",
            Category: "Issue Permit",
            Description: `Generate ${printActivityName} Document`,
            AutoContinue: true,
            VisibleToApplicant: true,
            DocumentNameFormula: [{ Value: printActivityName, IsOtherwise: true }],
            MigrationHTMLTemplate: printHtml,
            Fields: [],
            Routes: [{ Name: "Complete", ToActivity: "Permit Issued Email", Conditions: [] }],
        },
        {
            ActivityName: "Permit Issued Email",
            Type: "email",
            Category: "Issue Permit",
            Subject: "Permit Issued",
            Body: "<p>Dear ${AppName},</p><p>Your payment has been received and your permit has been successfully issued.</p><p>Please find the approved permit attached to this email. Keep a copy of the permit available at the construction site at all times during work.</p>",
            EmailFooterName: footerName,
            SendEmailToApplicant: true,
            Attachments: [{ PrintTemplateActivityName: printActivityName, Type: "printtemplate" }],
            Routes: [{ Name: "Continue", ToActivity: nextActivityName, Conditions: [] }],
        },
    ];

    if (includeDeniedNodes) {
        activities.push(...buildDeniedActivities(footerName));
    }
    return activities;
}

/** Build Select Required Inspections and individual inspection callworkflow activities. */
function buildInspectionActivities(inspectionTypes, permitLabel, completeActivityName) {
    if (!Array.isArray(inspectionTypes) || inspectionTypes.length === 0) return [];

    const coreTypes = Array.from(
        new Set(
            inspectionTypes
                .map((t) => String(t).trim())
                .filter((t) => t && !/^(other|not applicable|--select--)$/i.test(t))
        )
    );
    if (coreTypes.length === 0) return [];

    const fieldName = `${toPascalIdentifier(permitLabel)}InspectionItems`;
    const allOptions = [
        ...coreTypes.map((t) => ({ Label: t, Value: t })),
        { Label: "Other", Value: "Other" },
        { Label: "Not Applicable", Value: "Not Applicable" },
    ];

    const selectActivity = {
        ActivityName: "Select Required Inspections",
        Type: "form",
        Category: "Inspections",
        RoleName: "Building Staff - No Payment",
        Fields: [
            {
                Label: "Inspections needed",
                Type: "checkbox",
                Name: fieldName,
                Required: true,
                DBField: "InspectionName",
                DBTable: "Inspection",
                MatchedTemplateCode: fieldName,
                Options: allOptions,
            },
        ],
        Routes: [
            ...coreTypes.map((insp) => ({
                Name: "Required Inspections",
                ToActivity: /inspection$/i.test(insp) ? insp : `${insp} Inspection`,
                RouteActivity: "Required Inspections Condition",
                Conditions: [{ Field: fieldName, Operator: "CONTAINS", Value: insp }],
            })),
            {
                Name: "Required Inspections Condition",
                ToActivity: completeActivityName,
                RouteActivity: "Required Inspections Condition",
                Conditions: [],
                IsOtherwise: true,
            },
        ],
    };

    const callActivities = coreTypes.map((insp) => {
        const actName = /inspection$/i.test(insp) ? insp : `${insp} Inspection`;
        const inspUpper = toUpperUnderscoreKey(actName);
        return {
            ActivityName: actName,
            Type: "callworkflow",
            Category: "Inspections",
            Description: "Invoke a sub-workflow for additional processing",
            HelpText: "Click Open to Request an Inspection",
            TargetWorkflowName: actName,
            ParentToChildMappings: [
                { SourceField: "SiteAddress", TargetField: "SiteAddress" },
                { SourceField: "AppName", TargetField: `${inspUpper}_INSP_REQ_NAME` },
                { SourceField: "AppPhone", TargetField: `${inspUpper}_INSP_REQ_PHONE_NUM` },
                { SourceField: "AppEmail", TargetField: `${inspUpper}_INSP_REQ_EMAIL` },
                { SourceField: "AssignedInspector", TargetField: "InitialInspName" },
            ],
            Routes: [
                { Name: `${insp} Workflow Complete`, ToActivity: completeActivityName, Conditions: [] },
            ],
        };
    });

    return [selectActivity, ...callActivities];
}

/** Combine scraped back-office blocks (Sign-off, Set Fee, Issue Permit, Inspections) into chained activities. */
function buildBackOfficeWorkflowActivities(backOffice, opts = {}) {
    const permitLabel = opts.permitLabel || "Permit";
    const department = opts.department || "Building";
    const town = opts.town || "Pembroke";
    const footerName = `${town} ${department} Footer`;
    const completeName = opts.completeActivityName || "Application Approved";

    const hasSignOff = Array.isArray(backOffice.signOffDepts) && backOffice.signOffDepts.length > 0;
    const hasFee = Array.isArray(backOffice.feeItems) && backOffice.feeItems.length > 0;
    const hasIssue = Boolean(backOffice.issuePermit);
    const hasInsp = Array.isArray(backOffice.inspections) && backOffice.inspections.length > 0;

    if (!hasSignOff && !hasFee && !hasIssue && !hasInsp) return [];

    const inspStart = hasInsp ? "Select Required Inspections" : completeName;
    const issueStart = hasIssue ? "Assign Inspector (Optional)" : inspStart;
    const feeStart = hasFee ? "Set Fee" : issueStart;

    const activities = [];
    // Include Denied Email + Denied once if either Sign-off Approval or Issue Permit routes to it.
    let deniedAdded = false;
    if (hasSignOff) {
        activities.push(...buildSignOffActivities(backOffice.signOffDepts, footerName, feeStart, true));
        deniedAdded = true;
    }
    if (hasFee) {
        activities.push(...buildFeeActivities(backOffice.feeItems, department, footerName, issueStart));
    }
    if (hasIssue) {
        activities.push(
            ...buildIssuePermitActivities(backOffice.issuePermit, permitLabel, footerName, inspStart, !deniedAdded)
        );
    }
    if (hasInsp) {
        activities.push(...buildInspectionActivities(backOffice.inspections, permitLabel, completeName));
    }
    return activities;
}

/**
 * Navigate in a temporary tab to buildinghome.php, filter by PermitId/permitName,
 * click the Eye (View) icon on a submitted application, and scrape Sign-off, Fee Calculator,
 * Issue Permit, and Inspection types in read-only mode.
 */
async function scrapeBackOfficeFromBuildingHome(page, rawForm, options = {}) {
    if (!rawForm?.url || !/^https?:/i.test(rawForm.url)) return null;

    let permitId = null;
    let buildingHomeUrl = options.buildingHomeUrl || null;
    try {
        const parsedUrl = new URL(rawForm.url);
        permitId = parsedUrl.searchParams.get("PermitId");
        if (!buildingHomeUrl) {
            const sidebarHomeHref = await page
                .evaluate(() => document.querySelector('#menu-highlighter a[href*="home.php"]')?.href || "")
                .catch(() => "");
            buildingHomeUrl = sidebarHomeHref || new URL("buildinghome.php", rawForm.url).toString();
        }
    } catch {
        return null;
    }

    let detailPage = await page.context().newPage().catch(() => null);
    const createdNewTab = Boolean(detailPage);
    if (!detailPage) {
        detailPage = page;
    }
    try {
        await detailPage.goto(buildingHomeUrl, { waitUntil: "domcontentloaded", timeout: 30000 });
        const appTypeSelQuery = ".dataTables_scrollHead #application_type, #application_type";
        const appTypeSelect = detailPage.locator(appTypeSelQuery).first();
        const hasFilter = await appTypeSelect
            .waitFor({ state: "visible", timeout: 15000 })
            .then(() => true)
            .catch(() => false);
        if (!hasFilter) {
            console.log("[BackOffice] No #application_type dropdown found at", buildingHomeUrl);
            return null;
        }

        // Wait for AJAX-populated <option value="..."> entries (initially only "--Select--" exists).
        await detailPage
            .waitForFunction(
                () =>
                    Array.from(
                        document.querySelectorAll(".dataTables_scrollHead #application_type option, #application_type option")
                    ).some((o) => Boolean(o.value && o.value.trim())),
                { timeout: 15000 }
            )
            .catch(() => {});

        const targetOptionValue = await detailPage.evaluate(
            ({ targetPermitId, permitHint, headingHint }) => {
                const sel =
                    document.querySelector(".dataTables_scrollHead #application_type") ||
                    document.querySelector("#application_type");
                if (!sel) return null;
                const opts = Array.from(sel.options).filter((o) => o.value && o.value.trim());
                if (targetPermitId) {
                    const exact = opts.find((o) => o.value.toLowerCase() === targetPermitId.toLowerCase());
                    if (exact) return exact.value;
                }
                const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
                const hints = [permitHint, headingHint]
                    .map((h) => String(h || "").replace(/\b(permit|application|for|to|perform)\b/gi, "").trim())
                    .filter(Boolean);
                for (const h of hints) {
                    const hNorm = norm(h);
                    if (!hNorm) continue;
                    const match = opts.find((o) => {
                        const tNorm = norm(o.textContent);
                        return tNorm === hNorm || tNorm.includes(hNorm) || hNorm.includes(tNorm);
                    });
                    if (match) return match.value;
                }
                return null;
            },
            { targetPermitId: permitId, permitHint: options.permitName, headingHint: rawForm.heading }
        );

        if (!targetOptionValue) {
            console.log("[BackOffice] Could not match permit in #application_type for", { permitId, permitName: options.permitName });
            return null;
        }

        const waitForDataTableReload = async () => {
            await detailPage.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
            await detailPage
                .locator(".dataTables_processing")
                .first()
                .waitFor({ state: "hidden", timeout: 8000 })
                .catch(() => {});
            await detailPage.waitForTimeout(800);
        };

        await appTypeSelect.selectOption(targetOptionValue);
        await waitForDataTableReload();

        // Wait briefly for status options as well if populated via AJAX.
        const statusSelect = detailPage.locator(".dataTables_scrollHead #application_status, #application_status").first();
        await detailPage
            .waitForFunction(
                () =>
                    Array.from(
                        document.querySelectorAll(".dataTables_scrollHead #application_status option, #application_status option")
                    ).some((o) => Boolean(o.value && o.value.trim())),
                { timeout: 6000 }
            )
            .catch(() => {});

        const eyeRowSelector = "#BuildingHome tbody tr a.app_data.view_app, table.dataTable tbody tr a.app_data.view_app, tbody tr a.view_app";

        // Prefer "Permit Issued" row so Issue Permit & Inspection controls are fully populated; fallback to All statuses.
        const issuedOpt = await statusSelect
            .evaluate((sel) => {
                const opts = Array.from(sel?.options || []);
                const match = opts.find((o) => /permit issued|issued|approved|complete/i.test(o.textContent || o.value));
                return match?.value || null;
            })
            .catch(() => null);

        if (issuedOpt) {
            await statusSelect.selectOption(issuedOpt);
            await waitForDataTableReload();
            const issuedCount = await detailPage.locator(eyeRowSelector).count();
            if (issuedCount === 0) {
                await statusSelect.selectOption("");
                await waitForDataTableReload();
            }
        }

        const eyeBtn = detailPage.locator(eyeRowSelector).first();
        if ((await eyeBtn.count()) === 0) {
            console.log("[BackOffice] 0 rows with Eye button for permit", targetOptionValue);
            return null;
        }

        const rowPermitNum = await detailPage
            .evaluate(() => {
                const row = document.querySelector("#BuildingHome tbody tr, table.dataTable tbody tr");
                const txt = row?.innerText || "";
                const m = txt.match(/\b([A-Z]{1,4})-\d{2,4}-\d+\b/);
                return m ? m[1] : "";
            })
            .catch(() => "");

        await eyeBtn.click();
        await detailPage.locator("#transportlet .panel-heading.trans").first().waitFor({ state: "visible", timeout: 15000 });
        await detailPage.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});

        const dismissAnyOpenModal = async () => {
            const closeBtn = detailPage.locator('.modal.in button[data-dismiss="modal"], .modal.in .close, .modal.in button:has-text("OK"), .modal.in button:has-text("Close")').first();
            if (await closeBtn.isVisible().catch(() => false)) {
                await closeBtn.click({ force: true }).catch(() => {});
                await detailPage.waitForTimeout(250);
            }
        };

        // 1. Scrape Sign-off Departments
        let signOffDepts = [];
        const signOffHeader = detailPage.locator("#Sign-Off-title");
        if ((await signOffHeader.count()) > 0) {
            await signOffHeader.click().catch(() => {});
            await detailPage.locator('#assignsignoffpanel input[name^="SignOffDept"]').first().waitFor({ state: "attached", timeout: 6000 }).catch(() => {});
            await detailPage.waitForTimeout(400);
            signOffDepts = await detailPage.evaluate(() => {
                const boxes = Array.from(document.querySelectorAll('#assignsignoffpanel input[name^="SignOffDept"]'));
                const labels = boxes
                    .map((cb) => {
                        const lbl = cb.id ? document.querySelector(`label[for="${CSS.escape(cb.id)}"]`) : cb.closest("label, .md-checkbox");
                        return (lbl?.textContent || "").replace(/\s+/g, " ").trim();
                    })
                    .filter(Boolean);
                return Array.from(new Set(labels));
            });
            await dismissAnyOpenModal();
        }

        // 2. Scrape Fee Calculator Items
        let feeItems = [];
        const payFeeHeader = detailPage.locator("#Pay-Fee-title");
        if ((await payFeeHeader.count()) > 0) {
            await payFeeHeader.click().catch(() => {});
            await detailPage.waitForTimeout(500);
            const calcCollapse = detailPage.locator("#Calculatorcollapse");
            const isCalcOpen = await calcCollapse.evaluate((el) => el.classList.contains("in")).catch(() => false);
            if (!isCalcOpen) {
                await detailPage.locator('#PayFeeaccordion a[href="#Calculatorcollapse"], #Pay-Fee a:has-text("Fee Calculator")').first().click().catch(() => {});
            }
            await detailPage.locator("#calcfeepanel table.feetable tbody tr").first().waitFor({ state: "attached", timeout: 7000 }).catch(() => {});
            await detailPage.waitForTimeout(400);
            feeItems = await detailPage.evaluate(() => {
                const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
                const trs = Array.from(document.querySelectorAll("#calcfeepanel table.feetable tbody tr"));
                const items = [];
                let groupHeader = "";
                for (const tr of trs) {
                    const tds = Array.from(tr.children).filter((c) => c.matches("td, th"));
                    if (tds.length === 0) continue;
                    const input = tr.querySelector("input.checkclasscalc, input.textclasscalc, input[type='checkbox'], input[type='number'], input[type='text']:not([readonly])");
                    if (!input) {
                        const txt = clean(tr.textContent);
                        if (txt && !/^total amount$/i.test(txt) && tds.some((td) => td.hasAttribute("colspan"))) {
                            groupHeader = txt;
                        }
                        continue;
                    }
                    const title = clean(tds[0]?.textContent);
                    if (!title || /^total amount$/i.test(title)) continue;
                    const desc = clean(tds[2]?.textContent);
                    const isCheck = input.classList.contains("checkclasscalc") || input.type === "checkbox";
                    items.push({
                        groupHeader,
                        title,
                        inputType: isCheck ? "checkbox" : "number",
                        description: desc,
                    });
                }
                return items;
            });
            await dismissAnyOpenModal();
        }

        // 3. Scrape Inspection Types & Inspectors BEFORE Issue-Permit (so #LockIssuePermit cannot block it)
        let inspections = [];
        let formInspectors = [];
        const inspHeader = detailPage.locator("#Inspection-title");
        if ((await inspHeader.count()) > 0) {
            await inspHeader.click().catch(() => {});
            await detailPage.locator("#frmInspection select#InspectionType").first().waitFor({ state: "attached", timeout: 7000 }).catch(() => {});
            await detailPage.waitForTimeout(400);
            const inspExtracted = await detailPage.evaluate(() => {
                const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
                const isPlaceholder = (t) => !t || /^(?:-*select|select\s+(?:inspection|inspector|result|option))/i.test(t);
                const types = Array.from(document.querySelectorAll("#frmInspection select#InspectionType option"))
                    .map((o) => clean(o.textContent))
                    .filter((t) => !isPlaceholder(t));
                const insps = Array.from(document.querySelectorAll("#frmInspection select#InspectorName option"))
                    .map((o) => clean(o.textContent))
                    .filter((t) => !isPlaceholder(t));
                return { types: Array.from(new Set(types)), inspectors: Array.from(new Set(insps)) };
            });
            inspections = inspExtracted.types;
            formInspectors = inspExtracted.inspectors;
            await dismissAnyOpenModal();
        }

        // 4. Scrape Issue Permit / Print Permit HTML & Inspectors
        let issuePermit = null;
        let issueInspectors = [];
        const issueHeader = detailPage.locator("#Issue-Permit-title");
        if ((await issueHeader.count()) > 0) {
            await issueHeader.click().catch(() => {});
            await detailPage.locator("#lidivIssuePermit #PrintForm, #issuepermit #PrintForm, #IssuePermit, #LockIssuePermit.in").first().waitFor({ state: "attached", timeout: 6000 }).catch(() => {});
            await detailPage.waitForTimeout(500);
            const issueExtracted = await detailPage.evaluate(() => {
                const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
                const isPlaceholder = (t) => !t || /^(?:-*select|select\s+(?:inspection|inspector|result|option))/i.test(t);
                const printRoot = document.querySelector("#lidivIssuePermit #PrintForm, #issuepermit #PrintForm");
                let printHtml = "";
                if (printRoot) {
                    const clone = printRoot.cloneNode(true);
                    clone.querySelectorAll("script, button, .print-button-container, #watermark").forEach((n) => n.remove());
                    printHtml = clone.innerHTML.trim();
                }
                const inspOpts = Array.from(
                    document.querySelectorAll('#IssuePermit select[name*="Inspector"] option, #lidivIssuePermit select[name*="Inspector"] option, #InspectorNames option')
                )
                    .map((o) => clean(o.textContent))
                    .filter((t) => !isPlaceholder(t));

                const reqInspOpts = Array.from(document.querySelectorAll("#InspectionRequireDropDown option, select[name='InspectionRequire[]'] option"))
                    .map((o) => clean(o.textContent))
                    .filter((t) => !isPlaceholder(t));

                const permitNoTxt = clean(document.querySelector("#PermitNumber, #view_application #No")?.textContent);
                const prefixMatch = permitNoTxt.match(/\b([A-Z]{1,4})-\d{2,4}-\d+\b/);
                return {
                    printHtml,
                    inspectors: Array.from(new Set(inspOpts)),
                    requiredInspections: Array.from(new Set(reqInspOpts)),
                    permitPrefix: prefixMatch ? `${prefixMatch[1]}-` : "",
                };
            });
            await dismissAnyOpenModal();
            issueInspectors = issueExtracted.inspectors;
            issuePermit = {
                printHtml: issueExtracted.printHtml,
                inspectors: issueExtracted.inspectors,
                requiredInspections: issueExtracted.requiredInspections,
                permitPrefix: issueExtracted.permitPrefix || (rowPermitNum ? `${rowPermitNum}-` : ""),
            };
        }

        if (inspections.length === 0 && issuePermit?.requiredInspections?.length) {
            inspections = issuePermit.requiredInspections;
        }
        const mergedInspectors = Array.from(new Set([...issueInspectors, ...formInspectors]));
        if (issuePermit) {
            issuePermit.inspectors = mergedInspectors;
        }

        console.log(
            `[BackOffice] Scraped permit=${targetOptionValue}: depts=${signOffDepts.length}, fees=${feeItems.length}, issue=${Boolean(issuePermit)}, inspections=${inspections.length}`
        );

        return {
            sourceApplicationUrl: buildingHomeUrl,
            matchedPermitValue: targetOptionValue,
            signOffDepts,
            feeItems,
            issuePermit,
            inspections,
        };
    } finally {
        if (createdNewTab) {
            await detailPage.close().catch(() => {});
        } else {
            await detailPage.goto(rawForm.url, { waitUntil: "domcontentloaded", timeout: 15000 }).catch(() => {});
        }
    }
}

/**
 * Use the active AI model to convert the page's HTML form sections into sample.json structure.
 * Chunks 1 section per call (max 10 fields), then applies sample.json formulas & FormattedText rules.
 */
async function generateWorkflowJsonWithAI(page, model, options = {}) {
    const { HumanMessage, SystemMessage } = await import("@langchain/core/messages");
    const template = loadSampleTemplate();
    const rawForm = await extractRawFormSections(page);

    const systemInstruction = [
        "You convert extracted HTML form sections into the exact JSON structure of sample.json.",
        "Return ONLY valid JSON with no markdown, no comments, and no explanation.",
        "Output shape:",
        '{"WorkflowDescription":"Apply for a <Name> Permit","Department":"Building","Activities":[{"ActivityName":"<Section Name>","Fields":[{"Label":"...","Type":"text|dropdown|radio|checkbox|textarea|date|today|phone|email|currency|calculated|table","Name":"...","Required":true,"DBField":null,"DBTable":null,"MatchedTemplateCode":"...","Options":null,"ConditionallyVisible":null,"ConditionallyRequired":null}]}]}',
        "Rules:",
        "- Preserve EVERY field and the exact sectionName as ActivityName.",
        "- Fields like SiteAddress, SiteMBL, LCSName, ConName, OwnerAddress, ApplicantAddress, MailingAddress, ConAddress, WCAddress, JobSiteAddress, PlanAddress are ALWAYS Type 'text' or 'calculated' with Options: null.",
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

        const compactSections = chunks[idx].map((sec) => ({
            ...sec,
            fields: sec.fields.map((f) =>
                f.htmlType === "table"
                    ? {
                          section: f.section,
                          label: f.label,
                          htmlTag: "table",
                          htmlType: "table",
                          name: f.name,
                          required: f.required,
                          rowCount: f.TableLayout?.Rows?.length || 0,
                          note: "Preserve as Type 'table'; TableLayout is merged automatically.",
                      }
                    : f
            ),
        }));

        const promptPayload = JSON.stringify({
            pageTitle: rawForm.title,
            pageHeading: rawForm.heading,
            permitName: options.permitName || undefined,
            chunkIndex: `${idx + 1}/${chunks.length}`,
            sections: compactSections,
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
            const chunkTables = chunks[idx].flatMap((s) => s.fields.filter((f) => f.htmlType === "table"));
            const seenInChunk = new Set();

            for (const act of parsed.Activities) {
                const fields = (act.Fields || []).map((f) => {
                    let orig = rawFieldLookup.get(f.Name);
                    let normalizedInput = f;
                    if (!orig && String(f.Type || "").toLowerCase() === "table" && chunkTables.length === 1) {
                        orig = chunkTables[0];
                        normalizedInput = { ...f, Name: orig.name };
                    }
                    if (orig?.name) seenInChunk.add(orig.name);
                    return normalizeSampleField(normalizedInput, orig || {});
                });
                if (fields.length > 0) {
                    const actName = expectedSectionName || act.ActivityName || "Application Details";
                    const existing = aiActivities.find((a) => a.ActivityName === actName);
                    if (existing) existing.Fields.push(...fields);
                    else aiActivities.push({ ActivityName: actName, Fields: fields });
                }
            }
            for (const origTable of chunkTables) {
                if (!seenInChunk.has(origTable.name)) {
                    const tableField = normalizeSampleField({ Name: origTable.name }, origTable);
                    const actName = expectedSectionName || origTable.section || "Application Details";
                    const existing = aiActivities.find((a) => a.ActivityName === actName);
                    if (existing) existing.Fields.push(tableField);
                    else aiActivities.push({ ActivityName: actName, Fields: [tableField] });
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

    let backOffice = options.backOffice || null;
    if (!backOffice && options.includeBackOffice !== false && /^https?:/i.test(rawForm.url)) {
        options.onProgress?.({
            phase: "backoffice",
            completedChunks: chunks.length,
            totalChunks: chunks.length,
            label: "Inspecting BuildingHome (Sign-off, Fee, Issue Permit, Inspections)...",
        });
        backOffice = await scrapeBackOfficeFromBuildingHome(page, rawForm, options).catch((err) => {
            console.warn("Back-office scrape skipped:", err.message);
            return null;
        });
    }

    const enrichedActivities = applySampleJsonLogic(aiActivities, rawForm);
    const workflowJson = buildWorkflowEnvelope(rawForm, enrichedActivities, template, {
        ...options,
        backOffice,
        workflowDescription: options.workflowDescription || aiWorkflowDesc,
        department: options.department || aiDepartment,
    });

    return {
        workflowJson,
        meta: {
            sourceUrl: rawForm.url,
            sectionCount: workflowJson.Activities.length,
            fieldCount: workflowJson.Activities.reduce((sum, a) => sum + (a.Fields?.length || 0), 0),
            generatedBy: aiSuccessCount > 0 ? "ai" : "fallback",
            aiChunksSucceeded: `${aiSuccessCount}/${chunks.length}`,
            backOfficeIncluded: Boolean(backOffice),
        },
    };
}

/** Deterministic fallback extractor (without LLM calls). */
async function extractWorkflowJsonFromPage(page, options = {}) {
    const template = loadSampleTemplate();
    const rawForm = await extractRawFormSections(page);
    const baseActivities = rawForm.sections.map((sec) => ({
        ActivityName: sec.sectionName,
        Fields: sec.fields.map((f) => normalizeSampleField({ Name: f.name }, f)),
    }));
    const enrichedActivities = applySampleJsonLogic(baseActivities, rawForm);

    let backOffice = options.backOffice || null;
    if (!backOffice && options.includeBackOffice !== false && /^https?:/i.test(rawForm.url)) {
        backOffice = await scrapeBackOfficeFromBuildingHome(page, rawForm, options).catch((err) => {
            console.warn("Back-office scrape skipped:", err.message);
            return null;
        });
    }

    const workflowJson = buildWorkflowEnvelope(rawForm, enrichedActivities, template, {
        ...options,
        backOffice,
    });
    return {
        workflowJson,
        meta: {
            sourceUrl: rawForm.url,
            sectionCount: workflowJson.Activities.length,
            fieldCount: workflowJson.Activities.reduce((sum, a) => sum + (a.Fields?.length || 0), 0),
            generatedBy: "deterministic",
            backOfficeIncluded: Boolean(backOffice),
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
    scrapeBackOfficeFromBuildingHome,
    buildBackOfficeWorkflowActivities,
    saveWorkflowJson,
};

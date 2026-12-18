const fs = require("fs");
const os = require("os");
const path = require("path");

const OUTPUT_DIR =
    process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
        ? path.join(os.tmpdir(), "exported_workflows")
        : path.resolve(__dirname, "..", "exported_workflows");
const SAMPLE_JSON_PATH = path.join(__dirname, "sample.json");

const DB_MAPPING_BY_NAME = {
    SiteAddress: { DBField: "SiteAddress", DBTable: "application" },
    SiteMBL: { DBField: "MapBlockLot", DBTable: "application" },
    SiteUnitNo: { DBField: "UnitNumber", DBTable: "application" },
    TenantName: { DBField: "TenantName", DBTable: "commercial" },
    DumpingSiteLocationNotApplicable: { DBField: "DumpingSiteLocationNotApplicable", DBTable: "commercial" },
    DumpingSiteLocation: { DBField: "DumpingSiteLocation", DBTable: "commercial" },
    AuthorizedAgentName: { DBField: "AuthorizedAgentName", DBTable: "commercial" },
    AuthorizedAgentPhone: { DBField: "AuthorizedAgentPhone", DBTable: "commercial" },
    AuthorizedAgentEmail: { DBField: "AuthorizedAgentEmail", DBTable: "commercial" },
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
    OwnerName: {
        ExternalDataSourceType: "parcel-search-external-source",
        ExternalDataSourceActivityName: "Parcel Search",
        ExternalDataSourceFieldName: "PARCEL_SEARCH_OwnerName",
        CanEditExternalValue: true,
    },
    OwnerAddress: {
        ExternalDataSourceType: "parcel-search-external-source",
        ExternalDataSourceActivityName: "Parcel Search",
        ExternalDataSourceFieldName: "PARCEL_SEARCH_OwnerAddr1",
        CanEditExternalValue: true,
    },
    OwnerCity: {
        ExternalDataSourceType: "parcel-search-external-source",
        ExternalDataSourceActivityName: "Parcel Search",
        ExternalDataSourceFieldName: "PARCEL_SEARCH_OwnerCity",
        CanEditExternalValue: true,
    },
    OwnerState: {
        ExternalDataSourceType: "parcel-search-external-source",
        ExternalDataSourceActivityName: "Parcel Search",
        ExternalDataSourceFieldName: "PARCEL_SEARCH_OwnerState",
        CanEditExternalValue: true,
    },
    OwnerZip: {
        ExternalDataSourceType: "parcel-search-external-source",
        ExternalDataSourceActivityName: "Parcel Search",
        ExternalDataSourceFieldName: "PARCEL_SEARCH_OwnerZip",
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
    DemStrNum: { targetName: "DemolitionAddress", label: "Demolition Address" },
    DemStrName: { targetName: "DemolitionAddress", label: "Demolition Address" },
    AuthorizedAgentStrNum: { targetName: "AuthorizedAddress", label: "Authorized Address" },
    AuthorizedAgentStrName: { targetName: "AuthorizedAddress", label: "Authorized Address" },
    RAEStNum: { targetName: "RAEAddress", label: "Address" },
    RAEStName: { targetName: "RAEAddress", label: "Address" },
    GeneralContractorStNum: { targetName: "GeneralContractorAddress", label: "Address" },
    GeneralContractorStName: { targetName: "GeneralContractorAddress", label: "Address" },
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
    "NoStreet",
    "NoStrName",
    "NoMapBlockLotSelect",
    "NoStrNumber",
    "NoZone",
    "NoOwnerName",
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
    if (lower === "demolition application") return "Demolition Application";
    if (lower === "property ownership/authorized agent") return "Property Ownership/Authorized Agent";
    if (lower === "use group and construction type") return "Use Group and Construction Type";
    if (lower.startsWith("complete this section if existing building")) {
        return "Complete This Section If Existing Building Undergoing Renovations, Additions And/Or Change In Use";
    }
    if (lower === "building height and area") return "Building Height And Area";
    if (lower.startsWith("structural peer review")) return "Structural Peer Review (780 CMR 110.11)";
    if (lower === "property owner authorization") return "Property Owner Authorization";
    if (lower === "owner's insurance/authorization") return "Owner's Insurance/Authorization";
    if (/^worker'?s'?\s+compensation/i.test(lower)) {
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
            try {
                const permitId = new URL(window.location.href).searchParams.get("PermitId");
                if (permitId) {
                    const links = Array.from(document.querySelectorAll('#menu-highlighter a[href*="PermitId="]'));
                    const match = links.find((a) => (a.getAttribute("href") || "").toLowerCase().includes(permitId.toLowerCase()));
                    const linkTxt = cleanText(match?.textContent);
                    if (linkTxt && linkTxt.length < 120) return linkTxt;
                }
            } catch {
                // ignore URL parsing failure in offline HTML tests
            }

            const mainForm = document.querySelector(".portlet-body form[id], form.form-horizontal[id]");
            const rawCandidates = [
                document.querySelector(".portlet-title .caption"),
                document.querySelector(".page-title"),
                document.querySelector(".caption-subject"),
                document.querySelector("h1"),
                document.querySelector("h2"),
                document.querySelector("h3"),
            ];
            for (const el of rawCandidates) {
                if (!el) continue;
                if (el.closest("#DemolitionDiv, #DemolitionModal, .modal, #modelWindow")) continue;
                if (mainForm && mainForm.contains(el)) continue;
                const txt = cleanText(el.textContent);
                if (txt && txt.length < 120) return txt;
            }
            if (mainForm?.id) {
                const humanized = cleanText(mainForm.id.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " "));
                if (humanized && humanized.length < 120) return humanized;
            }
            return cleanText(document.title);
        };

        const stripNumberPrefix = (str) =>
            String(str || "")
                .replace(/\s+/g, " ")
                .trim()
                .replace(/^(?:\d+\.\d+\.?|\d{1,2}[.):]|\d{1,2}\s+[-–:])\s*(?=[A-Za-z([])/, "")
                .trim();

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
                const isChoice = el.tagName === "INPUT" && (el.type === "radio" || el.type === "checkbox");
                if (labelNode.contains(el) && cleanText(labelNode.textContent).length > 100) {
                    return "";
                }
                const txt = stripNumberPrefix(cleanText(labelNode.textContent).replace(/\*/g, ""));
                const maxLen = isChoice ? 350 : 120;
                if (txt && txt.length < maxLen) return txt;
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

        // Parse inline jQuery show/hide handlers into targetId -> [{ Field, Operator, Value }]
        const scriptTargetConditions = new Map();
        try {
            const fullScriptText = Array.from(document.querySelectorAll("script:not([src])"))
                .map((s) => (s.textContent || "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, ""))
                .join("\n");
            const handlerRe = /\$\(["']([^"']+)["']\)\.(?:on\(["'](?:change|click)["']\s*,\s*|change\(|click\()function\s*\(\)\s*\{([\s\S]{1,1400}?)\n\s*\}\);/g;
            let hm;
            while ((hm = handlerRe.exec(fullScriptText)) !== null) {
                const triggerSel = hm[1].trim();
                const body = hm[2];
                const nameMatch = triggerSel.match(/name\s*=\s*["']?([a-zA-Z0-9_]+)["']?/);
                const idMatch = triggerSel.match(/^#([a-zA-Z0-9_-]+)$/);
                const triggerEl = nameMatch
                    ? document.querySelector(`[name="${CSS.escape(nameMatch[1])}"]`)
                    : idMatch
                    ? document.getElementById(idMatch[1])
                    : null;
                if (!triggerEl) continue;
                const triggerField = (triggerEl.name || triggerEl.id || "").replace(/\[\]$/, "");
                if (!triggerField) continue;

                const isNotAppTrigger = /NotApp|NotApplicable|Uncheck/i.test(triggerField) || /NotApp|NotApplicable/i.test(triggerSel);
                const condExpr = (() => {
                    if (isNotAppTrigger) {
                        return [{ Field: triggerField, Operator: "NOT_EXISTS", Value: "" }];
                    }
                    if (/checked/.test(body) && /!checked|prop\(["']checked["']\)\s*==\s*false/.test(body)) {
                        return [{ Field: triggerField, Operator: "EXISTS", Value: "" }];
                    }
                    const eqMatch = body.match(/(?:val\(\)|\$this)\s*==\s*["']([^"']+)["']/);
                    if (eqMatch) {
                        return [{ Field: triggerField, Operator: "IS", Value: eqMatch[1] }];
                    }
                    if ((triggerEl.type || "").toLowerCase() === "checkbox") {
                        return [{ Field: triggerField, Operator: "EXISTS", Value: "" }];
                    }
                    return null;
                })();
                if (!condExpr) continue;

                const showActionRe = /\$\(["']#([a-zA-Z0-9_-]+)["']\)\.(?:removeClass\(["']display-none["']\)|show\(|css\(["']visibility["'],\s*["']visible["']\))/g;
                const hideIfCheckedRe = /is\(["']:checked["']\)\s*\)\s*\{[\s\S]{0,400}?\$\(["']#([a-zA-Z0-9_-]+)["']\)\.(?:hide\(|addClass\(["']display-none["']\))/g;
                let tm;
                while ((tm = showActionRe.exec(body)) !== null) {
                    const targetId = tm[1];
                    if (!isNotAppTrigger && !scriptTargetConditions.has(targetId)) {
                        scriptTargetConditions.set(targetId, condExpr);
                    }
                }
                if (isNotAppTrigger) {
                    while ((tm = hideIfCheckedRe.exec(body)) !== null) {
                        const targetId = tm[1];
                        if (!scriptTargetConditions.has(targetId)) {
                            scriptTargetConditions.set(targetId, [{ Field: triggerField, Operator: "NOT_EXISTS", Value: "" }]);
                        }
                    }
                }
            }
        } catch {
            // ignore script condition parsing errors
        }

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
            if (/^Variance(?:Date|Reason)$/i.test(name) || el.closest("#VarianceDiv, #VarianceDiv1, #VarianceDiv2")) {
                return [{ Field: "VarianceReq", Operator: "IS", Value: "Yes" }];
            }
            if (/^FlashingDiv$/i.test(el.closest("[id]")?.id || "") || el.closest("#FlashingDiv")) {
                return [{ Field: "Flashing", Operator: "IS", Value: "Yes" }];
            }
            if (/^DPWOtherSpecify$/i.test(name) || el.closest("#DPWOtherSpecifyDiv, #SECTION1_other_input_proposed_work_div")) {
                return [{ Field: "DescriptionProposedWork", Operator: "CONTAINS", Value: "Other" }];
            }
            if (/^DebrisSpecify$/i.test(name) || el.closest("#DebrisSpecifyDiv")) {
                return [{ Field: "DebrisLicensedDisposalSiteCheck", Operator: "EXISTS", Value: "" }];
            }
            if (el.closest("#ExistingBuildingDiv") && /^DescriptionProposedWork/i.test(name)) {
                return [{ Field: "DescriptionOfProposedWork", Operator: "IS", Value: "Existing" }];
            }
            if (!/^(?:RAECheck|RegisteredChk)$/i.test(name) && (/^RAE/i.test(name) || el.closest("#RAEDiv"))) {
                const raeSel = document.querySelector('[name="RAECheck"]');
                const regSel = document.querySelector('[name="RegisteredChk"]');
                if (raeSel) return [{ Field: "RAECheck", Operator: "IS", Value: "Applicable" }];
                if (regSel) {
                    const posOpt = regSel.tagName === "SELECT"
                        ? Array.from(regSel.options).find((o) => /^(?:yes|applicable)$/i.test(cleanText(o.textContent)))?.textContent?.trim()
                        : null;
                    return [{ Field: "RegisteredChk", Operator: "IS", Value: posOpt || "Yes" }];
                }
            }
            if (!/^GeneralContractorCheck$/i.test(name) && (/^(CompanyName|ResponsibleInchargeOfConstruction|GeneralContractor)/i.test(name) || el.closest("#GeneralContractorDiv"))) {
                if (document.querySelector('[name="GeneralContractorCheck"]')) {
                    return [{ Field: "GeneralContractorCheck", Operator: "IS", Value: "Applicable" }];
                }
            }

            // Dynamic lookup against parsed inline <script> visibility handlers
            let anc = el;
            while (anc && anc !== document.body) {
                if (anc.id && scriptTargetConditions.has(anc.id)) {
                    return scriptTargetConditions.get(anc.id);
                }
                anc = anc.parentElement;
            }

            const hiddenParent = el.closest(".display-none, [style*='display: none'], [style*='display:none']");
            if (!hiddenParent && window.getComputedStyle(el).display !== "none") return null;

            const containerId = hiddenParent?.id || el.id || "";
            if (/^VarianceDiv/i.test(containerId) || /Variance/i.test(name)) {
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
            const homeContractorDiv = el.closest("#HomeContractorDiv, .HomeContractorDiv");
            if (homeContractorDiv && (homeContractorDiv.classList.contains("display-none") || window.getComputedStyle(homeContractorDiv).display === "none")) continue;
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
        // Inline OwnerAgent, AppNameDeclare & WCAppName are represented via FormattedText / OwnerNameDeclare
        if (/^(OwnerAgent|WCAppName|AppNameDeclare)$/i.test(rawField.name)) continue;
        if (/^SOwner/i.test(rawField.name)) seenSecondaryOwner = true;

        let sectionName = inferSectionFromFieldName(rawField.name, normalizeSectionTitle(rawField.section));
        if (
            rawField.name === "BriefDescription" &&
            sectionName === "Demolition Application" &&
            seenMerged.has("Work Details::ZoneType")
        ) {
            sectionName = "Work Details";
        }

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

    const rawSections = [];
    const bySection = new Map();
    for (const field of mergedFields) {
        if (!bySection.has(field.section)) {
            const group = { sectionName: field.section, fields: [] };
            bySection.set(field.section, group);
            rawSections.push(group);
        }
        bySection.get(field.section).fields.push(field);
    }

    // Post-process combined DOM sections (Construction Services / Professional Design / Use Group)
    const sections = [];
    for (const sec of rawSections) {
        const lowerSec = sec.sectionName.toLowerCase();
        if (lowerSec.includes("construction services for projects")) {
            const raeIdx = sec.fields.findIndex((f) => /^(RAECheck|RAEName|GeneralContractorCheck)$/i.test(f.name));
            const cslFields = (raeIdx >= 0 ? sec.fields.slice(0, raeIdx) : sec.fields).filter(
                (f) => !/^(LCSApplicable|CSLEmail)$/i.test(f.name)
            );
            const profFields = raeIdx >= 0 ? sec.fields.slice(raeIdx) : [];

            sections.push({
                sectionName: "Construction Services For Projects Less Than 35,000 Cubic Feet Of Enclosed Space",
                fields: [
                    {
                        section: "Construction Services For Projects Less Than 35,000 Cubic Feet Of Enclosed Space",
                        name: "CSLSelection",
                        label: "CSL Selection",
                        htmlTag: "select-contractor",
                        htmlType: "select-contractor",
                        required: false,
                        contractorTypes: ["Licensed Construction Supervisor (CSL)"],
                        allowNotListedOption: true,
                        allowRegisterRenewOption: true,
                    },
                ],
                _isCSLSelection: true,
            });
            if (cslFields.length > 0) {
                sections.push({
                    sectionName: "CSL Manual Input",
                    fields: cslFields.map((f) => ({ ...f, section: "CSL Manual Input" })),
                    _isCSLManual: true,
                });
            }
            if (profFields.length > 0) {
                sections.push({
                    sectionName: "Professional Design And Constuction Services",
                    fields: profFields.map((f) => ({ ...f, section: "Professional Design And Constuction Services" })),
                });
            }
            continue;
        }

        if (lowerSec.includes("use group") && sec.fields.some((f) => f.name === "AssemblyCheck")) {
            const useMap = {
                AssemblyCheck: { opt: "Assembly", dep: "AssemblyGroup" },
                BusinessCheck: { opt: "Business" },
                EducationalCheck: { opt: "Educational" },
                FactoryCheck: { opt: "Factory", dep: "FactoryGroup" },
                HighHazardCheck: { opt: "High Hazard" },
                InstitutionalCheck: { opt: "Institutional", dep: "InstitutionalGroup" },
                MercantileCheck: { opt: "Mercantile" },
                ResidentialCheck: { opt: "Residential", dep: "ResidentialGroup" },
                StorageCheck: { opt: "Storage", dep: "StorageGroup" },
                UtilityCheck: { opt: "Utility", dep: "UtilitySpecify" },
                MixedUseCheck: { opt: "Mixed Use", dep: "MixedUseSpecify" },
                SpecialUseCheck: { opt: "Special Use", dep: "SpecialUseSpecify" },
            };
            const useOpts = [];
            const depConds = {};
            for (const [chk, cfg] of Object.entries(useMap)) {
                if (sec.fields.some((f) => f.name === chk)) {
                    useOpts.push({ Label: cfg.opt, Value: cfg.opt });
                    if (cfg.dep) depConds[cfg.dep] = [{ Field: "UseGroupSelection", Operator: "CONTAINS", Value: cfg.opt }];
                }
            }
            const nextFields = [];
            let insertedUseGroup = false;
            for (const f of sec.fields) {
                if (useMap[f.name]) {
                    if (!insertedUseGroup) {
                        insertedUseGroup = true;
                        nextFields.push({
                            section: sec.sectionName,
                            label: "Use Group",
                            htmlTag: "input",
                            htmlType: "checkbox",
                            name: "UseGroupSelection",
                            required: true,
                            options: useOpts,
                        });
                    }
                    continue;
                }
                if (depConds[f.name]) {
                    nextFields.push({ ...f, conditional: depConds[f.name] });
                } else {
                    nextFields.push(f);
                }
            }
            sections.push({ sectionName: sec.sectionName, fields: nextFields });
            continue;
        }

        sections.push(sec);
    }

    return {
        url: raw.url,
        title: raw.title,
        heading: raw.heading,
        totalFields: sections.reduce((sum, s) => sum + s.fields.length, 0),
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
                ? rawField.Options.map((o) => {
                    const lbl = String(o.Label ?? o.label ?? o.Value ?? o.value ?? "").trim();
                    return { Label: lbl, Value: lbl };
                })
                : Array.isArray(fallbackField.options)
                    ? fallbackField.options.map((o) => {
                        const lbl = String(o.Label ?? o.label ?? o.Value ?? o.value ?? "").trim();
                        return { Label: lbl, Value: lbl };
                    })
                    : null;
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
        const rows = (rawLayout.Rows || []).map((row, rIdx) => {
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
        });

        // If an intake table is a 4-column fee schedule (Title | Unit | Description | Total), populate missing FormulaOutputs.
        const totalTermNames = [];
        for (const row of rows) {
            const cells = row.Cells || [];
            if (cells.length >= 4 && cells[1]?.Entity && cells[2]?.StaticText && cells[3]?.Entity) {
                const rate = parseFeeRate(cells[2].StaticText);
                const valEnt = cells[1].Entity;
                const totalEnt = cells[3].Entity;
                if (rate > 0 && totalEnt.Type === "calculated" && !Array.isArray(totalEnt.FormulaOutputs)) {
                    if (valEnt.Type !== "checkbox") {
                        valEnt.Type = "number";
                        valEnt.MinValue = valEnt.MinValue ?? 0;
                    }
                    totalEnt.OutputFormat = totalEnt.OutputFormat || "Currency";
                    totalEnt.FormulaOutputs = [
                        valEnt.Type === "checkbox"
                            ? { Value: String(rate), Conditions: [{ Field: valEnt.Name, Operator: "EXISTS", Value: "" }] }
                            : { Value: `\${${valEnt.Name}} * ${rate}`, Conditions: [{ Field: valEnt.Name, Operator: "GREATER_THAN", Value: "0" }] },
                        { Value: "0", IsOtherwise: true },
                    ];
                }
                if (totalEnt.Name) totalTermNames.push(`\${${totalEnt.Name}}`);
            } else if (
                cells.length >= 2 &&
                /total amount/i.test(cells[0]?.StaticText || "") &&
                cells[1]?.Entity &&
                totalTermNames.length > 0
            ) {
                cells[1].Entity.Type = "calculated";
                cells[1].Entity.AllowEdit = true;
                cells[1].Entity.OutputFormat = cells[1].Entity.OutputFormat || "Currency";
                cells[1].Entity.FormulaOutputs = [{ Value: totalTermNames.join(" + "), IsOtherwise: true }];
            }
        }

        normalized.TableLayout = { Rows: rows };
    }

    if (rawField.AllowEdit !== undefined) normalized.AllowEdit = Boolean(rawField.AllowEdit);
    else if (normalized.Type === "calculated" || externalInfo.CanEditExternalValue) normalized.AllowEdit = true;
    if (Array.isArray(rawField.FormulaOutputs)) normalized.FormulaOutputs = rawField.FormulaOutputs;
    if (rawField.HelpText) normalized.HelpText = rawField.HelpText;
    if (rawField.HTMLContent) normalized.HTMLContent = rawField.HTMLContent;
    if (type === "select-contractor") {
        normalized.ContractorTypes = rawField.ContractorTypes || fallbackField.contractorTypes || ["Licensed Contractor"];
        normalized.AllowNotListedOption = rawField.AllowNotListedOption ?? fallbackField.allowNotListedOption ?? false;
        normalized.AllowRegisterRenewOption = rawField.AllowRegisterRenewOption ?? fallbackField.allowRegisterRenewOption ?? true;
    }

    return normalized;
}

function inferFieldType(item = {}) {
    const name = item.name || "";
    const label = item.label || "";
    if (item.htmlType === "select-contractor") return "select-contractor";
    if (item.htmlTag === "table" || item.htmlType === "table") return "table";
    if (item.htmlTag === "textarea" || item.htmlType === "textarea") return "textarea";
    if (item.htmlTag === "select") return "dropdown";
    if (item.htmlType === "radio") return "radio";
    if (item.htmlType === "checkbox") return "checkbox";
    if (/^(DeclarationDate|WCAppDate|DemDate)$/i.test(name)) return "today";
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

        // 6b. Property Ownership/Authorized Agent: TenantSame, DumpingSiteLocation, AgentSame
        if (byName.has("TenantSame") || byName.has("AgentSame")) {
            const makeSameRadioFormula = (radioName, ownerExpr, appExpr) => [
                { Value: ownerExpr, Conditions: [{ Field: radioName, Operator: "IS", Value: "Owner" }] },
                { Value: appExpr, Conditions: [{ Field: radioName, Operator: "IS", Value: "Applicant" }] },
                { Value: "", IsOtherwise: true },
            ];
            const dumpNaOpt = byName.get("DumpingSiteLocationNotApplicable")?.Options?.[0]?.Value || "Not Applicable";
            const poaMap = {
                TenantName: { radio: "TenantSame", owner: "${OwnerName}", app: "${AppName}" },
                AuthorizedAgentName: { radio: "AgentSame", owner: "${OwnerName}", app: "${AppName}" },
                AuthorizedAddress: { radio: "AgentSame", owner: "${OwnerAddress}", app: "${ApplicantAddress}" },
                AuthorizedAgentPhone: { radio: "AgentSame", owner: "${OwnerPhone}", app: "${AppPhone}" },
                AuthorizedAgentEmail: { radio: "AgentSame", owner: "${OwnerEmail}", app: "${AppEmail}" },
            };
            for (const f of fields) {
                const cfg = poaMap[f.Name];
                if (cfg) {
                    f.Type = "calculated";
                    f.AllowEdit = true;
                    f.FormulaOutputs = makeSameRadioFormula(cfg.radio, cfg.owner, cfg.app);
                } else if (f.Name === "DumpingSiteLocation" && byName.has("DumpingSiteLocationNotApplicable")) {
                    f.Type = "text";
                    f.ConditionallyVisible = [{ Field: "DumpingSiteLocationNotApplicable", Operator: "NOT_EXISTS", Value: dumpNaOpt }];
                }
            }
            if (byName.has("TenantSame") && !byName.has("TenantText")) {
                const tIdx = fields.findIndex((f) => f.Name === "TenantSame");
                fields.splice(tIdx >= 0 ? tIdx : 0, 0, makeFormattedTextField("TenantText", "Tenant :", "<p><h3>Tenant :</h3></p>"));
            }
            if (byName.has("AgentSame") && !byName.has("AuthorizedAgentText")) {
                const aIdx = fields.findIndex((f) => f.Name === "AgentSame");
                fields.splice(
                    aIdx >= 0 ? aIdx : fields.length,
                    0,
                    makeFormattedTextField("AuthorizedAgentText", "Authorized Agent/Owner", "<p><h3>Authorized Agent/Owner</h3></p>")
                );
            }
        }

        // 7. Worker's Compensation: Formulas + FormattedText sections matching sample.json
        if (/worker'?s'?\s+compensation/i.test(actLower)) {
            const wcFormulaMap = {
                WCName: { expr: "${APPLICANT_FULL_NAME}", calc: true },
                WCAddress: { expr: "${APPLICANT_STREET_ADDRESS}", calc: true },
                WCCity: { expr: "${APPLICANT_CITY}", calc: true },
                WCState: { expr: "${APPLICANT_STATE}", calc: true },
                WCZip: { expr: "${AppZip}", calc: false },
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
                if (f.Name === "WCProjectTypeOther") {
                    f.Required = true;
                    f.ConditionallyVisible = [{ Field: "WCProjectType", Operator: "IS", Value: "Other" }];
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
            const insCoIdx = fields.findIndex((f) => f.Name === "WCInsuranceCompanyName");
            if (insCoIdx >= 0 && !byName.has("WCKey")) {
                fields.splice(
                    insCoIdx,
                    0,
                    makeFormattedTextField(
                        "WCKey",
                        "Workers Comp Text",
                        "<p>*Workers' compensation policy information must be included. Employers must also fill out the section below showing their workers' compensation policy information.</p><p>+Homeowners who submit this affidavit indicating they are doing all work and then hire outside contractors must submit a new affidavit indicating such.</p><p>++Contractors that check this box must attach an additional sheet showing the name of the sub-contractors and their workers' comp. policy number if they have employees.</p>",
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
            const declTextIdx = fields.findIndex((f) => f.Name === "DeclarationTextWorkersComp");
            if (declTextIdx >= 0 && !byName.has("JobSiteVerificationLabel")) {
                fields.splice(
                    declTextIdx,
                    0,
                    makeFormattedTextField(
                        "JobSiteVerificationLabel",
                        "Job Site Attach Label",
                        "<p>Attach a copy of the worker's compensation policy declaration page (showing the policy number and expiration date).</p><p>Failure to secure coverage as required under MGL c. 152, § 25A is a criminal violation punishable by a fine up to $1,500.00 and/or one-year imprisonment, as well as civil penalties in the form of a STOP WORK ORDER and a fine of up to $250.00 a day against the violator.</p>",
                        { ConditionallyVisible: [] }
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

        // 8. Estimated Cost: multi-trade sum + EstimatedValuePolicyText FormattedText
        if (actLower === "estimated cost") {
            const feeNames = ["FeeBuilding", "FeeElectrical", "FeePlumbing", "FeeGas", "FeeMechanical", "FeeFireProtection"];
            const presentFees = feeNames.filter((n) => byName.has(n));
            if (presentFees.length >= 2) {
                // Drop internal amendment placeholder from intake Estimated Cost section
                fields = fields.filter((f) => f.Name !== "AmendConstCost");
                const estField = fields.find((f) => f.Name === "EstimatedCost");
                if (estField) {
                    estField.Type = "calculated";
                    estField.Label = "Total = (1+2+3+4+5+6)";
                    estField.Required = true;
                    estField.FormulaOutputs = [
                        { Value: presentFees.map((n) => `\${${n}}`).join(" + "), IsOtherwise: true },
                    ];
                }
            }
            if (rawForm.staticHints?.hasMunicipalPolicyText && !byName.has("EstimatedValuePolicyText")) {
                fields.push(
                    makeFormattedTextField(
                        "EstimatedValuePolicyText",
                        "When by municipal policy.",
                        "<p>(When by municipal policy.)</p>"
                    )
                );
            }
        }

        // 9. Owner's Insurance/Authorization & Property Owner Authorization
        const hasInsuranceCov = byName.has("InsuranceCoverage");
        const waiverField = byName.get("InsuranceWaiver");
        if (hasInsuranceCov || waiverField) {
            const ownerVal =
                waiverField?.Options?.find((o) => /^owner$/i.test(o.Value))?.Value || "Owner";
            const agentVal =
                waiverField?.Options?.find((o) => /agent|contractor/i.test(o.Value))?.Value || "Contractor / Agent";
            const notCovCond = hasInsuranceCov
                ? [{ Field: "InsuranceCoverage", Operator: "IS_NOT", Value: "Yes" }]
                : null;
            const ownerCond = [{ Field: "InsuranceWaiver", Operator: "IS", Value: ownerVal }];
            const agentCond = [{ Field: "InsuranceWaiver", Operator: "IS", Value: agentVal }];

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
                    f.Label = "I,";
                    if (!hasInsuranceCov) f.ConditionallyVisible = ownerCond;
                    f.FormulaOutputs = hasInsuranceCov
                        ? [{ Value: "${OwnerName}", IsOtherwise: true }]
                        : [
                            { Value: "${OwnerName}", Conditions: ownerCond },
                            { Value: "", IsOtherwise: true },
                        ];
                } else if (f.Name === "OwnerEmailAutoFill") {
                    f.Type = "calculated";
                    f.AllowEdit = true;
                    f.FormulaOutputs = [{ Value: "${OwnerEmail}", IsOtherwise: true }];
                    f.ConditionallyRequired = agentCond;
                    if (notCovCond) f.ConditionallyVisible = notCovCond;
                } else if (f.Name === "OwnerPhoneAutoFill") {
                    f.Type = "calculated";
                    f.AllowEdit = true;
                    f.FormulaOutputs = [{ Value: "${OwnerPhone}", IsOtherwise: true }];
                } else if (f.Name === "CopySignedContract" && !hasInsuranceCov) {
                    f.ConditionallyVisible = ownerCond;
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
            if (!hasInsuranceCov && byName.has("OwnerNameDeclare") && !byName.has("OwnerAuthText")) {
                const idx = fields.findIndex((f) => f.Name === "OwnerNameDeclare");
                fields.splice(
                    idx >= 0 ? idx + 1 : fields.length,
                    0,
                    makeFormattedTextField(
                        "OwnerAuthText",
                        "Owner auth text",
                        "<p>as owner of the subject property hereby authorize to act on my behalf, in all matters relative to work authorized by this building permit application.</p>",
                        { ConditionallyVisible: ownerCond }
                    )
                );
            }
            if (!hasInsuranceCov && byName.has("CopySignedContract") && !byName.has("ORText")) {
                const idx = fields.findIndex((f) => f.Name === "CopySignedContract");
                fields.splice(
                    idx >= 0 ? idx : fields.length,
                    0,
                    makeFormattedTextField("ORText", "OR text", "<p><h3>OR,</h3></p>", { ConditionallyVisible: ownerCond })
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

        // 11. Contractor Information / CSL Manual Input -> VerifyLink & CSL/Contractor Selection flags
        let targetActivityName = act.ActivityName;
        const isContractorSelection = actLower.includes("construction services for projects") || byName.has("CSLSelection");
        const isCSLManual = actLower === "csl manual input";
        const isContractorSection =
            actLower === "contractor information" ||
            (actLower !== "manual input contractor information" && !isCSLManual && (byName.has("ConName") || byName.has("ConLicNum")));

        if ((isCSLManual || actLower === "manual input contractor information") && byName.has("LCSLicNum") && !byName.has("VerifyLink")) {
            const licTypeIdx = fields.findIndex((f) => f.Name === "LCSLicType");
            fields.splice(
                licTypeIdx >= 0 ? licTypeIdx + 1 : fields.length,
                0,
                makeFormattedTextField(
                    "VerifyLink",
                    "Verify Link",
                    "<a href='https://www.mass.gov/orgs/board-of-building-regulations-and-standards' target='_blank'>Verify License</a>"
                )
            );
        }

        if (isContractorSection && !sectionActivities.some((a) => a.ActivityName === "Contractor Selection")) {
            const conTypes = (byName.get("ConLicType")?.Options || [])
                .map((o) => String(o.Label || "").trim())
                .filter((t) => t && !/^-*select/i.test(t));
            enriched.push({
                ActivityName: "Contractor Selection",
                Fields: [
                    {
                        Name: "CLicenseSelection",
                        Label: "Contractor Selection",
                        MatchedTemplateCode: "CLicenseSelection",
                        Type: "select-contractor",
                        Required: false,
                        ContractorTypes: conTypes.length > 0 ? conTypes : ["Licensed Contractor"],
                        AllowNotListedOption: false,
                        AllowRegisterRenewOption: true,
                    },
                ],
                _isContractorSelection: true,
                _selectionConditionField: "CLICENSESELECTION_BUSINESS_NAME",
            });
            targetActivityName = "Manual Input Contractor Information";
            if (byName.has("ConLicNum") && !byName.has("VerifyLink")) {
                fields.push(
                    makeFormattedTextField(
                        "VerifyLink",
                        "Verify Link",
                        "<a href='https://madpl.mylicense.com/Verification/Search.aspx' target='_blank'>Verify License</a>"
                    )
                );
            }
        }

        const outSec = { ActivityName: targetActivityName, Fields: fields };
        if (isContractorSelection) {
            outSec._isContractorSelection = true;
            outSec._selectionConditionField = "CSLSELECTION_BUSINESS_NAME";
        }
        if (actLower === "demolition application") outSec._isDemolitionSection = true;
        if (/worker'?s'?\s+compensation/i.test(actLower)) {
            outSec._isWorkersComp = true;
        }
        enriched.push(outSec);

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
                _isPropertyOwnerAuth: !hasInsuranceCov,
                _agentValue: waiverField?.Options?.find((o) => /agent|contractor/i.test(o.Value))?.Value || "Agent",
            });
        }
    }

    // Apply NotApplicable checkbox visibility rules and normalize condition values against actual Options
    const allFieldsByName = new Map();
    for (const sec of enriched) {
        for (const f of sec.Fields || []) {
            if (f?.Name) allFieldsByName.set(f.Name, f);
        }
    }

    const explicitNaTargets = {
        BuildingSetbacksNotApplicable: [
            "RequiredFront", "RequiredLeftSide", "RequiredRightSide", "RequiredRear",
            "ProvidedFront", "ProvidedLeftSide", "ProvidedRightSide", "ProvidedRear", "DistanceWetland",
        ],
        SquareAreaWorkNotApplicable: ["SquareAreaWork"],
        WaterSupplyNotApplicable: ["WaterSupply"],
        FloodZoneNotApplicable: ["FloodZone", "FloodElevation", "OutsideFloodZone"],
        SewageDisposalSystemNotApplicable: ["SewageDisposalSystem"],
        DemolitionAppReviewProcessNotApp: ["HistoricCommitteeReview"],
        ExistingBuildingNotApp: ["ExistingUseGroup", "ProposedUseGroup", "ExistingHazardIndex", "ProposedHazardIndex"],
        DumpingSiteLocationNotApplicable: ["DumpingSiteLocation"],
    };

    for (const sec of enriched) {
        const secFields = sec.Fields || [];
        const naBoxes = secFields.filter((f) => f?.Type === "checkbox" && /(?:NotApplicable|NotApp)$/i.test(f.Name));
        for (const cb of naBoxes) {
            const optVal = cb.Options?.[0]?.Value || "Yes";
            const cond = [{ Field: cb.Name, Operator: "NOT_EXISTS", Value: optVal }];
            const explicitList = explicitNaTargets[cb.Name];
            const basePrefix = cb.Name.replace(/(?:NotApplicable|NotApp)$/i, "");
            for (const targetField of secFields) {
                if (!targetField || targetField.Name === cb.Name) continue;
                if (targetField.ConditionallyVisible?.length) continue;
                const isExplicit = explicitList ? explicitList.includes(targetField.Name) : false;
                const isPrefixMatch = basePrefix.length >= 4 && targetField.Name.startsWith(basePrefix);
                if (isExplicit || isPrefixMatch) {
                    targetField.ConditionallyVisible = cond.map((c) => ({ ...c }));
                }
            }
        }
    }

    const resolveConditionList = (condList) => {
        if (!Array.isArray(condList)) return;
        for (const c of condList) {
            if (!c?.Field) continue;
            const trigger = allFieldsByName.get(c.Field);
            const opts = trigger?.Options;
            if (!Array.isArray(opts) || opts.length === 0) continue;
            const want = String(c.Value || "").trim();
            if (!want) {
                if (opts.length === 1) c.Value = opts[0].Label;
                continue;
            }
            const wantLower = want.toLowerCase();
            const exact = opts.find((o) => o.Label.toLowerCase() === wantLower);
            if (exact) {
                c.Value = exact.Label;
                continue;
            }
            const partial = opts.find((o) => o.Label.toLowerCase().includes(wantLower) || wantLower.includes(o.Label.toLowerCase()));
            if (partial) {
                c.Value = partial.Label;
            } else if (opts.length === 1 && /exists/i.test(c.Operator || "")) {
                c.Value = opts[0].Label;
            }
        }
    };

        // Also drop any condition pointing to an unknown/skipped trigger field (e.g., hidden HomeContractorDiv)
        const pruneConditions = (condList) => {
            if (!Array.isArray(condList) || condList.length === 0) return condList;
            const kept = condList.filter((c) => c?.Field && allFieldsByName.has(c.Field));
            return kept.length > 0 ? kept : null;
        };
        for (const sec of enriched) {
            for (const f of sec.Fields || []) {
                f.ConditionallyVisible = pruneConditions(f?.ConditionallyVisible);
                f.ConditionallyRequired = pruneConditions(f?.ConditionallyRequired);
                resolveConditionList(f?.ConditionallyVisible);
                resolveConditionList(f?.ConditionallyRequired);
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

const MAX_FIELD_LABEL_LEN = 25;

/** Shorten a field label cleanly to at most maxLen chars while preserving whole words where possible. */
function shortenLabelToLimit(rawLabel, maxLen = MAX_FIELD_LABEL_LEN) {
    const clean = String(rawLabel || "").replace(/\s+/g, " ").trim();
    if (clean.length <= maxLen) return clean;

    const noParens = clean.replace(/\s*\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
    const candidate = noParens.length > 0 && noParens.length <= clean.length ? noParens : clean;
    if (candidate.length <= maxLen) return candidate;

    let cut = candidate.slice(0, maxLen);
    const nextChar = candidate[maxLen];
    if (nextChar && !/\s/.test(nextChar)) {
        const lastSpace = cut.lastIndexOf(" ");
        if (lastSpace >= 8) cut = cut.slice(0, lastSpace);
    }
    cut = cut.replace(/[\s\-:;,./*]+$/g, "").trim();
    const withoutTrailingConnector = cut.replace(/\s+(?:of|for|and|or|the|to|in|on|with|a|an|no)$/i, "").trim();
    if (withoutTrailingConnector.length >= 8) cut = withoutTrailingConnector;
    return cut.slice(0, maxLen).trim() || clean.slice(0, maxLen).trim();
}

/** Strip leading numeric outline prefixes like "5.3 ", "1. ", "8.1 " from field labels. */
function stripLeadingNumberPrefix(label) {
    return String(label || "")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/^(?:\d+\.\d+\.?|\d{1,2}[.):]|\d{1,2}\s+[-–:])\s*(?=[A-Za-z([])/, "")
        .trim();
}

/**
 * Enforce workflow-wide field standards:
 * 1) Strip leading numbering prefixes (e.g. "5.3 Type of Building" -> "Type of Building").
 * 2) Any field Label > 25 chars is shortened <= 25 chars and its full label is saved to HelpText.
 * 3) Dropdown, checkbox, and radio Options always have Value equal to Label.
 */
function enforceWorkflowFieldStandards(workflowJson) {
    const visitField = (field) => {
        if (!field || typeof field !== "object") return;

        if (typeof field.Label === "string") {
            const rawTrimmed = stripLeadingNumberPrefix(field.Label);
            field.Label = rawTrimmed;
            if (rawTrimmed.length > MAX_FIELD_LABEL_LEN) {
                if (!field.HelpText || String(field.HelpText).trim() === rawTrimmed) {
                    field.HelpText = rawTrimmed;
                } else if (!String(field.HelpText).includes(rawTrimmed)) {
                    field.HelpText = `${rawTrimmed} - ${String(field.HelpText).trim()}`;
                }
                field.Label = shortenLabelToLimit(rawTrimmed, MAX_FIELD_LABEL_LEN);
            }
        }

        const t = String(field.Type || "").toLowerCase();
        if ((t === "dropdown" || t === "checkbox" || t === "radio") && Array.isArray(field.Options)) {
            field.Options = field.Options.map((o) => {
                const lbl = String(o?.Label ?? o?.label ?? o?.Value ?? o?.value ?? "").replace(/\s+/g, " ").trim();
                return { Label: lbl, Value: lbl };
            });
        }

        if (Array.isArray(field.ChildFields)) {
            for (const cf of field.ChildFields) visitField(cf);
        }
        if (Array.isArray(field.TableLayout?.Rows)) {
            for (const row of field.TableLayout.Rows) {
                for (const cell of row?.Cells || []) {
                    if (cell?.Entity) visitField(cell.Entity);
                }
            }
        }
    };

    for (const act of workflowJson?.Activities || []) {
        if (String(act?.Type || "").toLowerCase() === "email" && "Category" in act) {
            delete act.Category;
        }
        for (const f of act?.Fields || []) visitField(f);
    }
    return workflowJson;
}

/** Assemble the full sample.json workflow envelope from section activities and conditional routes. */
function buildWorkflowEnvelope(rawForm, sectionActivities, template, options = {}) {
    const permitLabel = options.permitName || rawForm.heading || rawForm.title || "Permit";
    const department =
        options.department ||
        (/\/building\//i.test(rawForm.url) ? "Building" : template.Department);
    const town = detectTownFromUrl(rawForm.url);
    const footerName = `${town} ${department} Footer`;

    const formFieldNames = new Set();
    for (const sec of sectionActivities || []) {
        for (const f of sec.Fields || []) {
            if (f?.Name) formFieldNames.add(f.Name);
        }
    }

    const backOfficePlan = options.backOffice
        ? buildBackOfficePlan(options.backOffice, {
            permitLabel,
            department,
            town,
            completeActivityName: template.completeActivity.ActivityName,
            formFieldNames,
        })
        : { activities: [], entryActivities: [], categories: null, numberPrefix: null, terminalActivityName: null };

    const backOfficeActivities = backOfficePlan.activities;
    const hasBackOffice = backOfficeActivities.length > 0;
    const hasSignOffApproval = backOfficeActivities.some((a) => a.ActivityName === "Sign-off Approval");
    const postIntakeTargets =
        backOfficePlan.entryActivities.length > 0
            ? backOfficePlan.entryActivities
            : [template.completeActivity.ActivityName];
    const firstSectionName = sectionActivities[0]?.ActivityName || postIntakeTargets[0];

    const extraIntakeActivities = [];
    const activitiesWithRoutes = sectionActivities.map((sec, idx) => {
        const nextSec = sectionActivities[idx + 1];
        let routes;

        if (sec._isContractorSelection && nextSec) {
            const afterManual = sectionActivities[idx + 2]?.ActivityName || postIntakeTargets[0];
            const condField = sec._selectionConditionField || "CLICENSESELECTION_BUSINESS_NAME";
            routes = [
                {
                    Name: "Contractor Info",
                    ToActivity: nextSec.ActivityName,
                    RouteActivity: condField.startsWith("CSL") ? "CSL Manual Input or Not" : "Manual Contractor info or not",
                    Conditions: [{ Field: condField, Operator: "NOT_EXISTS" }],
                },
                {
                    Name: "Default Route",
                    ToActivity: afterManual,
                    RouteActivity: condField.startsWith("CSL") ? "CSL Manual Input or Not" : "Manual Contractor info or not",
                    IsOtherwise: true,
                },
            ];
        } else if (nextSec?._isDemolitionSection) {
            const afterDemo = sectionActivities[idx + 2]?.ActivityName || postIntakeTargets[0];
            const demoField =
                sec.Fields?.find((f) => /DescriptionProposedWork/i.test(f.Name) && f.Type === "checkbox")?.Name ||
                "DescriptionProposedWork";
            routes = [
                {
                    Name: "Demolition",
                    ToActivity: nextSec.ActivityName,
                    Conditions: [{ Field: demoField, Operator: "CONTAINS", Value: "Demolition" }],
                },
                {
                    Name: "Default Route",
                    ToActivity: afterDemo,
                    IsOtherwise: true,
                },
            ];
        } else if (sec._isDemolitionSection && nextSec) {
            routes = [{ Name: "Route for Demolition Application PDF", ToActivity: "Demolition Application PDF", Conditions: [] }];
            const demoMeta = options.backOffice?.townMeta || options.backOffice?.issuePermit?.printTemplateMeta || options.backOffice?.issueCO || {};
            const demoSealUrl = demoMeta.sealUrl || demoMeta.logoUrl || "";
            const demoDeptLines = Array.isArray(demoMeta.departmentLines) && demoMeta.departmentLines.length
                ? demoMeta.departmentLines
                : [demoMeta.deptTitle || `${town} ${department} Department`, ...(demoMeta.deptAddressLines || [])].filter(Boolean);
            const demoHeaderHtml = demoSealUrl || demoDeptLines.length
                ? `<div style='display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:10px;'>${demoSealUrl ? `<img src='${escapeHtml(demoSealUrl)}' style='width:72px;height:72px;object-fit:contain;' />` : ""}<div>${demoDeptLines.map((l, i) => `<div style='${i === 0 ? "font-size:14px;font-weight:bold;line-height:18px;" : "font-size:10px;line-height:14px;"}'>${escapeHtml(l)}</div>`).join("")}</div></div>`
                : "";
            const demHtml =
                `<div class='permit-wrapper' style='font-family:Arial,Helvetica,sans-serif;font-size:11px;padding:12px;'>` +
                `${demoHeaderHtml}` +
                `<div style='margin-bottom:14px;'><h2 style='margin:0;font-size:18px;font-weight:bold;'>Demolition Application</h2></div>` +
                `<hr style='border:none;border-top:1px solid #ccc;margin-bottom:16px;'>` +
                `<div style='font-size:11px;line-height:1.6;margin-bottom:12px;'>YOU HAVE TO PROVIDE THE FOLLOWING LETTERS OR APPROVALS FROM THE PROPER AGENCY OR PROFESSIONAL:</div>` +
                `<ul style='font-size:11px;margin-top:0;margin-bottom:20px;'><li>A letter that there is or there is no Asbestos present</li><li>Attach Rodent Control Report</li><li>Obtain a Wiring Permit</li><li>Obtain a Plumbing Permit</li><li>Sign off from Fire Department and Board of Health</li></ul>` +
                `<table style='width:100%;border-collapse:collapse;margin-bottom:12px;'><tr><td style='width:18%;font-size:11px;'>Demolition Address</td><td style='width:82%;color:#993333;font-weight:bold;font-size:11px;'>\${DemolitionAddress}</td></tr></table>` +
                `<table style='width:100%;border-collapse:collapse;margin-bottom:12px;'><tr><td style='width:10%;font-size:11px;'>City</td><td style='width:22%;color:#993333;font-weight:bold;font-size:11px;'>\${DemCity}</td><td style='width:10%;font-size:11px;'>State</td><td style='width:22%;color:#993333;font-weight:bold;font-size:11px;'>\${DemState}</td><td style='width:10%;font-size:11px;'>Zip</td><td style='width:26%;color:#993333;font-weight:bold;font-size:11px;'>\${DemZip}</td></tr></table>` +
                `<div style='margin-bottom:12px;'><span style='font-size:11px;'>What is being Demolished (Include Size): </span><span style='color:#993333;font-weight:bold;font-size:11px;'>\${Demolished}</span></div>` +
                `<table style='width:100%;border-collapse:collapse;margin-bottom:12px;'><tr><td style='width:15%;font-size:11px;'>Owner Name</td><td style='width:35%;color:#993333;font-weight:bold;font-size:11px;'>\${DemOwnerName}</td><td style='width:15%;font-size:11px;'>Telephone</td><td style='width:35%;color:#993333;font-weight:bold;font-size:11px;'>\${DemOwnerPhone}</td></tr></table>` +
                `<table style='width:100%;border-collapse:collapse;margin-bottom:12px;'><tr><td style='width:15%;font-size:11px;'>Contractor</td><td style='width:20%;color:#993333;font-weight:bold;font-size:11px;'>\${DemContrName}</td><td style='width:15%;font-size:11px;'>Lic. No.</td><td style='width:20%;color:#993333;font-weight:bold;font-size:11px;'>\${DemLicNum}</td><td style='width:15%;font-size:11px;'>Telephone</td><td style='width:15%;color:#993333;font-weight:bold;font-size:11px;'>\${DemContrPhone}</td></tr></table>` +
                `<div style='margin-bottom:12px;font-size:11px;'>If using a dumpster, did you get approval from the Fire Department? <span style='color:#993333;font-weight:bold;'>\${DemDumpsApproval}</span></div>` +
                `<div style='margin-bottom:12px;'><span style='font-size:11px;'>Where will Debris be Disposed to: </span><span style='color:#993333;font-weight:bold;font-size:11px;'>\${DemDebrisDisposed}</span></div>` +
                `<table style='width:100%;border-collapse:collapse;margin-bottom:16px;'><tr><td style='width:20%;font-size:11px;'>When will you start</td><td style='width:30%;color:#993333;font-weight:bold;font-size:11px;'>\${DemStart}</td><td style='width:20%;font-size:11px;'>When will you Finish</td><td style='width:30%;color:#993333;font-weight:bold;font-size:11px;'>\${DemFinish}</td></tr></table>` +
                `<div style='margin-bottom:20px;font-size:11px;'>Oil Tanks or similar storage tanks present on the site and have they been properly removed? <span style='color:#993333;font-weight:bold;'>\${OilTanks}</span></div>` +
                `<table style='width:100%;border-collapse:collapse;'><tr><td style='width:75%;font-size:11px;'>I do hereby certify under the pains &amp; penalties of perjury that the information provided above is true and correct.</td></tr><tr><td><div style='color:#993333;font-weight:bold;font-size:11px;'>\${DemDeclaration}</div></td></tr></table>` +
                `<table><tr><td style='width:10%;font-size:11px;'>Date</td><td style='width:90%;color:#993333;font-weight:bold;font-size:11px;'>\${DemDate}</td></tr></table></div>`;
            extraIntakeActivities.push({
                ActivityName: "Demolition Application PDF",
                Type: "printtemplate",
                AutoContinue: true,
                DocumentNameFormula: [{ Value: "Demolition Application", IsOtherwise: true }],
                MigrationHTMLTemplate: demHtml,
                Fields: [],
                Routes: [{ Name: "Complete Demolition Application PDF", ToActivity: nextSec.ActivityName, Conditions: [] }],
            });
        } else if (nextSec?._isSharingStep) {
            const afterSharing = sectionActivities[idx + 2]?.ActivityName || postIntakeTargets[0];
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
            if (nextSec._isPropertyOwnerAuth && hasBackOffice) {
                routes.push({
                    Name: `${afterSharing} To Route`,
                    ToActivity: afterSharing,
                    Conditions: [],
                });
            }
        } else if (sec._isSharingStep && sec._isPropertyOwnerAuth && hasBackOffice && hasSignOffApproval) {
            routes = [
                {
                    Name: "Continue to Property Owner Confirmation Email",
                    ToActivity: "Property Owner Confirmation Email",
                    Conditions: [],
                },
            ];
            extraIntakeActivities.push(
                {
                    ActivityName: "Property Owner Confirmation Email",
                    Type: "email",
                    Description: "Owner Confirmation",
                    RoleRecipients: [],
                    To: ["${AppEmail}", "${OwnerEmail}"],
                    CC: [],
                    BCC: [],
                    Subject: "Owner Confirmation",
                    Body: "<p>Dear ${OwnerName},</p><p>We have received an application for permit for your own property whose details are listed below.</p><p><strong>Address:</strong> ${SiteAddress}</p><p><strong>Applicant Name:</strong> ${AppName}</p><p><strong>Permit Type:</strong> ${WORKFLOW_NAME}</p><p>Please click the link below to approve the work being done on the property.</p>",
                    EmailFooterName: footerName,
                    Routes: [{ Name: "Continue to Property Owner Confirmation Signature", ToActivity: "Property Owner Confirmation Signature", Conditions: [] }],
                },
                {
                    ActivityName: "Property Owner Confirmation Signature",
                    Fields: [
                        { Name: "AppNoField", Label: "App No.", MatchedTemplateCode: "AppNoField", Type: "display", DisplayFieldCode: "APPLICATION_NUMBER", Required: false },
                        { Name: "ParcelAddressField", Label: "Parcel Address", MatchedTemplateCode: "ParcelAddressField", Type: "display", DisplayFieldCode: "PARCEL_SEARCH_Address", Required: false },
                        { Name: "ApplicantNameField", Label: "Applicant Name", MatchedTemplateCode: "ApplicantNameField", Type: "display", DisplayFieldCode: "AppName", Required: false },
                        { Name: "PermitTypeField", Label: "Permit Type", MatchedTemplateCode: "PermitTypeField", Type: "display", DisplayFieldCode: "WORKFLOW_NAME", Required: false },
                        makeFormattedTextField(
                            "AuthorizationDeclarationText",
                            "Authorization Text",
                            "<p>I, ${OwnerName} as owner of the subject property, hereby authorize the applicant to act on my behalf, in all matters relative to work authorized by this building permit application.</p><p><strong>I do hereby certify under the pains & penalties of perjury that the information provided above is true and correct.</strong></p>"
                        ),
                        { Name: "PropertyOwnerSignature", Label: "Property Owner Signature", Type: "signature", Required: true, MatchedTemplateCode: "PropertyOwnerSignature" },
                        { Name: "ConfirmationDate", Label: "Date", Type: "today", Required: true, MatchedTemplateCode: "ConfirmationDate" },
                    ],
                    Routes: [{ Name: "Continue Route", ToActivity: "Sign-off Approval", Conditions: [] }],
                }
            );
        } else if (sec._isWorkersComp && hasBackOffice && nextSec) {
            routes = [
                {
                    Name: "Continue Workers Compensation Insurance Affidavit",
                    ToActivity: "Workers Compensation Insurance Affidavit PDF",
                    Conditions: [],
                },
            ];
            const wcMeta = options.backOffice?.townMeta || options.backOffice?.issuePermit?.printTemplateMeta || options.backOffice?.issueCO || {};
            const wcSealUrl = wcMeta.sealUrl || wcMeta.logoUrl || "";
            const wcDeptLines = Array.isArray(wcMeta.departmentLines) && wcMeta.departmentLines.length
                ? wcMeta.departmentLines
                : [wcMeta.deptTitle || `${town} ${department} Department`, ...(wcMeta.deptAddressLines || [])].filter(Boolean);
            const wcDeptTitle = wcDeptLines[0] || `${town} ${department} Department`;
            const wcLogoImg = wcSealUrl ? `<img src='${escapeHtml(wcSealUrl)}' style='width:72px;height:72px;object-fit:contain;margin-right:12px;' />` : "";
            const wcAddrHtml = wcDeptLines.slice(1).map((l) => `<div style='font-size:10px;line-height:14px;'>${escapeHtml(l)}</div>`).join("");
            const wcPdfHtml =
                `<html><head><style>.town-logo{width:80px;height:80px;}.dept-title{font-size:14px;font-weight:bold;line-height:18px;}.header-inner{display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;}</style></head>` +
                `<div class='header-inner'>${wcLogoImg ? `<div>${wcLogoImg}</div>` : ""}<div><div class='dept-title'>${escapeHtml(wcDeptTitle)}</div>${wcAddrHtml}</div></div>` +
                `<div class='permit-wrapper' style='font-family:Arial,Helvetica,sans-serif;font-size:10px;padding:10px;'>` +
                `<div style='font-size:12px;margin-bottom:14px;'>Workers Compensation Insurance affidavit must be completed and submitted with this application. Failure to provide this affidavit will result in the denial of the issuance of the building permit.</div>` +
                `<div style='font-size:12px;margin-bottom:14px;'>Worker's Compensation Insurance affidavit: Builders/Contractors/Electricians/Plumber — TO BE FILED WITH THE PERMITTING AUTHORITY</div>` +
                `<table style='width:100%;border-collapse:collapse;margin-bottom:12px;'>` +
                `<tr><td colspan='6' style='padding-bottom:6px;font-size:14px;'><b>Applicant Information:</b></td></tr>` +
                `<tr><td style='width:40%;font-size:11px;'>Name (Business / Organization / Individual)</td><td colspan='5' style='color:#993333;font-weight:bold;font-size:11px;'>\${WCName}</td></tr>` +
                `<tr><td style='font-size:11px;'>Address</td><td colspan='5' style='color:#993333;font-weight:bold;font-size:11px;'>\${WCAddress}</td></tr>` +
                `<tr><td style='font-size:11px;'>City / State / Zip</td><td colspan='2' style='color:#993333;font-weight:bold;font-size:11px;'>\${WCCity}</td><td style='color:#993333;font-weight:bold;font-size:11px;'>\${WCState}</td><td colspan='2' style='color:#993333;font-weight:bold;font-size:11px;'>\${WCZip}</td></tr>` +
                `<tr><td style='font-size:11px;'>Telephone</td><td colspan='5' style='color:#993333;font-weight:bold;font-size:11px;'>\${WCPhone}</td></tr>` +
                `</table><hr style='border:none;border-top:1px solid #999;margin:12px 0;'>` +
                `<div style='font-size:11px;margin-bottom:8px;'>Are you an employer? Check the appropriate box.</div>` +
                `<div style='color:#993333;font-weight:bold;font-size:11px;margin-bottom:8px;'>\${WCCategory}</div>` +
                `<div style='font-size:11px;margin-bottom:10px;'>How Many Employees? <span style='color:#993333;font-weight:bold;'>\${WCNoEmployee}</span></div>` +
                `<hr style='border:none;border-top:1px solid #999;margin:12px 0;'>` +
                `<div style='font-weight:bold;margin-bottom:6px;'>Type of Project</div>` +
                `<div style='color:#993333;font-weight:bold;font-size:11px;margin-bottom:6px;'>\${WCProjectType}</div>` +
                `<div style='font-size:11px;margin-bottom:12px;'>Other: <span style='color:#993333;font-weight:bold;'>\${WCProjectTypeOther}</span></div>` +
                `<table style='width:100%;border-collapse:collapse;margin-bottom:14px;'>` +
                `<tr><td style='width:30%;font-size:11px;'>Insurance Company Name</td><td colspan='3' style='color:#993333;font-weight:bold;font-size:11px;'>\${WCInsuranceCompanyName}</td></tr>` +
                `<tr><td style='font-size:11px;'>Policy # or Self-Ins. Lic. #</td><td style='color:#993333;font-weight:bold;font-size:11px;'>\${WCPolicyNumber}</td><td style='font-size:11px;'>Expiration Date</td><td style='color:#993333;font-weight:bold;font-size:11px;'>\${WCExpirationDate}</td></tr>` +
                `</table>` +
                `<div style='font-weight:bold;margin-bottom:6px;'>Job Site Address</div>` +
                `<table style='width:100%;border-collapse:collapse;margin-bottom:14px;'>` +
                `<tr><td style='width:22%;font-size:11px;'>Job Site Address</td><td colspan='5' style='color:#993333;font-weight:bold;font-size:11px;'>\${JobSiteAddress}</td></tr>` +
                `<tr><td style='font-size:11px;'>City / State / Zip</td><td colspan='2' style='color:#993333;font-weight:bold;font-size:11px;'>\${JobSiteCity}</td><td style='color:#993333;font-weight:bold;font-size:11px;'>\${JobSiteState}</td><td colspan='2' style='color:#993333;font-weight:bold;font-size:11px;'>\${JobSiteZip}</td></tr>` +
                `</table><hr style='border:none;border-top:1px solid #999;margin:12px 0;'>` +
                `<div style='font-size:11px;margin-bottom:10px;'>Attach a copy of the worker's compensation policy declaration page (showing the policy number and expiration date).</div>` +
                `<div style='font-size:11px;margin-bottom:10px;'>I, <span style='color:#993333;font-weight:bold;'>\${AppName}</span>, do hereby certify under the pains and penalties of perjury that the information provided above is true and correct.</div>` +
                `<table style='width:100%;border-collapse:collapse;margin-top:10px;'><tr><td style='width:15%;font-size:11px;'>Telephone</td><td style='width:35%;color:#993333;font-weight:bold;font-size:11px;'>\${WCAppPhone}</td><td style='width:15%;font-size:11px;'>Date</td><td style='width:35%;color:#993333;font-weight:bold;font-size:11px;'>\${WCAppDate}</td></tr></table>` +
                `<div style='margin-top:10px;font-size:11px;'>I have read the instructions and agreed: <span style='color:#993333;font-weight:bold;'>\${WCDeclaration}</span></div></div></html>`;

            extraIntakeActivities.push({
                ActivityName: "Workers Compensation Insurance Affidavit PDF",
                Type: "printtemplate",
                AutoContinue: true,
                DocumentNameFormula: [{ Value: "Workers Compensation Affidavit", IsOtherwise: true }],
                MigrationHTMLTemplate: wcPdfHtml,
                Fields: [],
                Routes: [{ Name: "Complete Workers Compensation Insurance Affidavit PDF", ToActivity: nextSec.ActivityName, Conditions: [] }],
            });
        } else if (nextSec) {
            routes = [{ Name: "Continue", ToActivity: nextSec.ActivityName, Conditions: [] }];
        } else {
            routes = postIntakeTargets.map((target) => ({
                Name: "Continue",
                ToActivity: target,
                Conditions: [],
            }));
            if (sec.ActivityName === "Declaration" && hasBackOffice && hasSignOffApproval && formFieldNames.has("IsLCSDifferent")) {
                routes.push(
                    {
                        Name: "CSL Confirmation or Not Route",
                        ToActivity: "Instructions for Sharing CSL Confirmation",
                        Conditions: [{ Field: "IsLCSDifferent", Operator: "IS", Value: "No" }],
                    },
                    {
                        Name: "Sign-offs Approved or Not Route",
                        ToActivity: "Sign-off Approval",
                        IsOtherwise: true,
                    }
                );
                extraIntakeActivities.push(
                    {
                        ActivityName: "Instructions for Sharing CSL Confirmation",
                        Fields: [
                            makeFormattedTextField(
                                "ShareWithCSL",
                                "Share app with CSL",
                                "<p>When you click next, an email will be sent to the CSL. Please share the application with the CSL by selecting Share in the upper right corner.</p>"
                            ),
                        ],
                        Routes: [{ Name: "Continue to CSL Confirmation Email", ToActivity: "CSL Confirmation Email", Conditions: [] }],
                    },
                    {
                        ActivityName: "CSL Confirmation Email",
                        Type: "email",
                        Description: "CSL Confirmation",
                        RoleRecipients: [],
                        To: ["${LCSEMAIL}", "${CSLSELECTION_CONTACT_EMAIL}"],
                        CC: [],
                        BCC: [],
                        Subject: "CSL Confirmation",
                        Body: "<p>Hello,</p><p>You have been selected as a contractor for a ${WORKFLOW_NAME}. Please use the link below to approve of the selection.</p>",
                        EmailFooterName: footerName,
                        Routes: [{ Name: "Continue to CSL Confirmation", ToActivity: "CSL Confirmation", Conditions: [] }],
                    },
                    {
                        ActivityName: "CSL Confirmation",
                        Fields: [
                            { Name: "CSLSiteAdd", Label: "Site Address", MatchedTemplateCode: "CSLSiteAdd", Type: "display", DisplayFieldCode: "SiteAddress", Required: false },
                            { Name: "CSLApplName", Label: "Applicant Name:", MatchedTemplateCode: "CSLApplName", Type: "display", DisplayFieldCode: "APPLICANT_FULL_NAME", Required: false },
                            { Name: "CSLDescr", Label: "Brief Description:", MatchedTemplateCode: "CSLDescr", Type: "display", DisplayFieldCode: "BriefDescription", Required: false },
                            { Name: "CSLPermitType", Label: "Permit Type", MatchedTemplateCode: "CSLPermitType", Type: "display", DisplayFieldCode: "WORKFLOW_NAME", Required: false },
                            makeFormattedTextField(
                                "CSLConfirmText",
                                "CSL confirm text",
                                "<p>I, ${CSLSELECTION_APPLICANT_FULL_NAME}${LCSName} as Licensed Construction Supervisor will be responsible for the work done at ${SiteAddress} for Home Improvement Contractor.</p>"
                            ),
                            {
                                Label: "I agree",
                                Type: "checkbox",
                                Name: "CSLConfirmDecl",
                                DBField: "",
                                DBTable: "",
                                Required: true,
                                MatchedTemplateCode: "CSLConfirmDecl",
                                Options: [{ Label: "Yes", Value: "Yes" }],
                            },
                            { Name: "CSLConfDate", Label: "Date", Type: "today", Required: false, MatchedTemplateCode: "CSLConfDate" },
                        ],
                        Routes: [{ Name: "Route to Sign-offs Approved or Not", ToActivity: "Sign-off Approval", Conditions: [] }],
                    }
                );
            }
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

    const terminalActivities = backOfficePlan.terminalActivityName === "End" ? [] : [template.completeActivity];

    const workflowJson = {
        WorkflowDescription:
            options.workflowDescription ||
            (/^apply for/i.test(permitLabel) ? permitLabel : `Apply for a ${permitLabel.replace(/\s+permit$/i, "")} Permit`),
        ApplicationDescriptionTemplate: template.ApplicationDescriptionTemplate,
        Department: department,
        Activities: [
            template.parcelSearchActivity,
            requireUser,
            ...activitiesWithRoutes,
            ...extraIntakeActivities,
            ...backOfficeActivities,
            ...terminalActivities,
        ],
        Categories: backOfficePlan.categories || template.Categories,
        AutoVoidGoBeyondActivityName: template.AutoVoidGoBeyondActivityName,
        AutoVoidDaysUntilVoid: template.AutoVoidDaysUntilVoid,
        NumberPrefix: backOfficePlan.numberPrefix || template.NumberPrefix,
        StartingNumber: template.StartingNumber,
        FixedClientApplicationNumberLength: template.FixedClientApplicationNumberLength,
        ResetClientAppNumberMonth: template.ResetClientAppNumberMonth,
        ResetClientAppNumberDay: template.ResetClientAppNumberDay,
        EndActivityAutoSubmit: template.EndActivityAutoSubmit,
        VisibleToPublic: template.VisibleToPublic,
    };

    return enforceWorkflowFieldStandards(workflowJson);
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

/** Build a GeoPermits formula expression from complex PermitEyes fee calculator descriptions. */
function buildFeeFormulaExpr(description, valName, fallbackRate = 0) {
    const desc = String(description || "").trim();
    const parseNum = (s) => {
        const n = Number(String(s || "").replace(/,/g, ""));
        return Number.isFinite(n) ? n : 0;
    };

    // Pattern 1: "X $35.00 per sq ft, $9 per $1000 (Minimum Fee $100)"
    const sqftPer1000Min = desc.match(
        /\$\s*([\d,.]+)\s*per\s*sq\.?\s*ft[^$]*\$\s*([\d,.]+)\s*per\s*\$\s*1,?000.*minimum(?:\s*fee)?\s*\$\s*([\d,.]+)/i
    );
    if (sqftPer1000Min) {
        const sqRate = parseNum(sqftPer1000Min[1]);
        const perK = parseNum(sqftPer1000Min[2]);
        const minFee = parseNum(sqftPer1000Min[3]);
        return `MAX(${minFee}, (\${${valName}} * ${sqRate} / 1000) * ${perK})`;
    }

    // Pattern 2: "$9 per $1000 (Minimum Fee $100.00)"
    const per1000Min = desc.match(
        /\$\s*([\d,.]+)\s*per\s*\$\s*1,?000.*minimum(?:\s*fee)?\s*\$\s*([\d,.]+)/i
    );
    if (per1000Min) {
        const perK = parseNum(per1000Min[1]);
        const minFee = parseNum(per1000Min[2]);
        return `MAX(${minFee}, (\${${valName}} / 1000) * ${perK})`;
    }

    // Pattern 3: "$9 per $1000" (without minimum)
    const per1000 = desc.match(/\$\s*([\d,.]+)\s*per\s*\$\s*1,?000/i);
    if (per1000) {
        const perK = parseNum(per1000[1]);
        return `(\${${valName}} / 1000) * ${perK}`;
    }

    // Pattern 4: "3% or $120.00 (whichever is greater)"
    const pctOrMin = desc.match(/([\d.]+)\s*%\s*or\s*\$\s*([\d,.]+)/i);
    if (pctOrMin) {
        const frac = Number((parseNum(pctOrMin[1]) / 100).toFixed(6));
        const minFee = parseNum(pctOrMin[2]);
        return `MAX(${minFee}, \${${valName}} * ${frac})`;
    }

    // Pattern 5: "$110.00 plus $5.00 per fixture"
    const basePlusPer = desc.match(/\$\s*([\d,.]+)\s*plus\s*\$\s*([\d,.]+)\s*per/i);
    if (basePlusPer) {
        const base = parseNum(basePlusPer[1]);
        const perUnit = parseNum(basePlusPer[2]);
        return `${base} + (\${${valName}} * ${perUnit})`;
    }

    const rate = fallbackRate || parseFeeRate(desc);
    return `\${${valName}} * ${rate}`;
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
            Routes: [{ Name: `${dept} Route`, ToActivity: `${dept} Sign-off`, Conditions: [] }],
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
                    LogicalOperator: "ANY",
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
            Type: "form",
            Category: "Sign-off",
            RoleName: `${dept} Sign-off`,
            Fields: [
                makeFormattedTextField(
                    codeId,
                    "failedtext",
                    "<p>The sign-off has been set as &ldquo;Disapproved&rdquo; or &ldquo;Incomplete&rdquo;. When it has been set as &ldquo;Approved&rdquo;, &ldquo;Approved with Condition&rdquo;, or &ldquo;Not Applicable&rdquo; the application will be able to continue to be processed.</p><p>Click &quot;SUBMIT&quot; to provide another sign-off.</p>"
                ),
            ],
            Routes: [{ Name: "Submit", ToActivity: `${dept} Sign-off`, Conditions: [] }],
        });
    }

    const completeEmail = {
        ActivityName: "Sign-offs Complete Email",
        Type: "email",
        Description: "Sign-off review completion notification",
        RoleRecipients: ["Building Staff - No Payment"],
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
                Name: nextActivityName === "Issue Permit" ? "Route to Assign Inspector" : `Route to ${nextActivityName}`,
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
        const numExpr = isCheckbox ? String(rate) : buildFeeFormulaExpr(item.description, valName, rate);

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
            Label: `${item.title} Total`,
            MatchedTemplateCode: totalName,
            Type: "calculated",
            OutputFormat: "Currency",
            Required: false,
            FeeType: isCheckbox ? "fixed" : "Advanced",
            FormulaOutputs: [
                isCheckbox
                    ? {
                        Value: numExpr,
                        Conditions: [{ Field: valName, Operator: "EXISTS", Value: "" }],
                    }
                    : {
                        Value: numExpr,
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

function inferTradePrefix(permitLabel, scrapedPrefix = "") {
    if (scrapedPrefix) {
        const clean = String(scrapedPrefix).replace(/-+$/, "");
        if (clean) return `${clean}-`;
    }
    const stripped = String(permitLabel || "Permit")
        .replace(/\b(commercial|residential|minor|major|permit|application|apply|for|a)\b/gi, "")
        .trim();
    const letter = (stripped || String(permitLabel || "P")).replace(/[^a-zA-Z]/g, "").slice(0, 1).toUpperCase() || "P";
    return `${letter}-`;
}

/** Build Checklist Items, Attachments Required Email, Applicant Document Upload, Staff Review, and Resubmit activities. */
function buildChecklistActivities(checklistItems, permitLabel, footerName, nextActivityName) {
    if (!Array.isArray(checklistItems) || checklistItems.length === 0) return [];

    const cleanItems = Array.from(new Set(checklistItems.map((i) => String(i).trim()).filter(Boolean)));
    if (cleanItems.length === 0) return [];

    const checklistFieldName = `${toPascalIdentifier(permitLabel)}ChecklistItems`;
    const itemOptions = [
        ...cleanItems.map((item) => ({ Label: item, Value: item })),
        { Label: "Other", Value: "Other" },
    ];

    const uploadFileFields = cleanItems.map((item, idx) => {
        const fieldCode = `${toPascalIdentifier(item)}Doc${idx > 0 ? idx + 1 : ""}`;
        return {
            Label: item,
            HelpText: item,
            Type: "file",
            Name: fieldCode,
            Required: true,
            FileTypes: "pdf,jpeg,jpg,xls,doc,docx,xlsx",
            RequireReview: true,
            DBField: null,
            DBTable: null,
            Content: null,
            MinValue: 0,
            MinLength: 0,
            MatchedTemplateCode: fieldCode,
            Options: null,
            ConditionallyVisible: [{ Field: checklistFieldName, Operator: "IS", Value: item }],
            ConditionallyRequired: null,
            ChildFields: null,
            TableLayout: null,
        };
    });

    return [
        {
            ActivityName: "Checklist Items",
            Category: "Checklist",
            Type: "form",
            RoleName: "Building Staff - No Payment",
            Fields: [
                {
                    Label: "Select Checklist Items",
                    Type: "checkbox",
                    Name: checklistFieldName,
                    Required: false,
                    DBField: "ChecklistName",
                    DBTable: "checklist",
                    MatchedTemplateCode: checklistFieldName,
                    Options: itemOptions,
                },
                {
                    Label: "Specify:",
                    Type: "text",
                    Name: "OtherChecklistItems",
                    Required: true,
                    DBField: "OtherChecklistSpecify",
                    DBTable: "checklist",
                    MatchedTemplateCode: "OtherChecklistItems",
                    ConditionallyVisible: [{ Field: checklistFieldName, Operator: "IS", Value: "Other" }],
                },
            ],
            Routes: [
                {
                    Name: "Continue",
                    ToActivity: "Attachments Required Email",
                    RouteActivity: "Require Attachments or Not",
                    Conditions: [{ Field: checklistFieldName, Operator: "EXISTS", Value: "" }],
                },
                {
                    Name: "Otherwise",
                    ToActivity: nextActivityName,
                    RouteActivity: "Require Attachments or Not",
                    IsOtherwise: true,
                },
            ],
        },
        {
            ActivityName: "Attachments Required Email",
            Type: "email",
            SendEmailToApplicant: true,
            Subject: "${WORKFLOW_NAME} - Attachments Required",
            Body: `<p>Please click below and attach the following items: <br> \${${checklistFieldName}} <br> \${OtherChecklistItems}</p>`,
            EmailFooterName: footerName,
            Routes: [{ Name: "Continue to Applicant Document Upload", ToActivity: "Applicant Document Upload", Conditions: [] }],
        },
        {
            ActivityName: "Applicant Document Upload",
            Category: "Checklist",
            Type: "form",
            Fields: [
                ...uploadFileFields,
                makeFormattedTextField("OtherDocText", "Other doc text", "<p>Please also attach ${OtherChecklistItems}.</p>"),
                {
                    Label: "Other Documents",
                    Type: "file",
                    Name: "OtherDocument",
                    Required: true,
                    FileTypes: "pdf,jpeg,jpg,xls,doc,docx,xlsx",
                    RequireReview: true,
                    DBField: null,
                    DBTable: null,
                    Content: null,
                    MinValue: 0,
                    MinLength: 0,
                    MatchedTemplateCode: "OtherDocument",
                    Options: null,
                    ConditionallyVisible: [{ Field: checklistFieldName, Operator: "IS", Value: "Other" }],
                    ConditionallyRequired: null,
                    ChildFields: null,
                    TableLayout: null,
                },
            ],
            Routes: [{ Name: "Next", ToActivity: "Staff Review", Conditions: [] }],
        },
        {
            ActivityName: "Staff Review",
            Category: "Checklist",
            Type: "form",
            RoleName: "Building Staff - No Payment",
            Fields: [
                {
                    Label: "Checklist Complete?",
                    Type: "radio",
                    Name: "ChecklistComplete",
                    Required: true,
                    DBField: "ChecklistComplete",
                    DBTable: "checklist",
                    MatchedTemplateCode: "ChecklistComplete",
                    Options: [
                        { Label: "Yes", Value: "Yes" },
                        { Label: "No", Value: "No" },
                    ],
                },
                {
                    Label: "Missing Checklist Items",
                    Type: "text",
                    Name: "MissingChecklistItems",
                    DBField: "MissingChecklistItems",
                    DBTable: "checklist",
                    MatchedTemplateCode: "MissingChecklistItems",
                },
            ],
            Routes: [
                {
                    Name: "Checklist Not Confirmed",
                    ToActivity: "Checklist Not Confirmed Email",
                    Conditions: [{ Field: "ChecklistComplete", Operator: "IS", Value: "No" }],
                },
                {
                    Name: "Checklist Confirmed",
                    ToActivity: nextActivityName,
                    IsOtherwise: true,
                },
            ],
        },
        {
            ActivityName: "Checklist Not Confirmed Email",
            Type: "email",
            Subject: "Missing Checklist Items",
            Body: "<p>Your checklist is incomplete. Missing items: ${MissingChecklistItems}</p>",
            EmailFooterName: footerName,
            SendEmailToApplicant: true,
            Routes: [{ Name: "Continue", ToActivity: "Checklist Resubmit", Conditions: [] }],
        },
        {
            ActivityName: "Checklist Resubmit",
            Category: "Checklist",
            Type: "form",
            Fields: [
                makeFormattedTextField("MissingDocText", "Missing doc text", "<p>Please also attach ${MissingChecklistItems}</p>"),
                {
                    Label: "Upload Missing Documents",
                    Type: "file",
                    Name: "MissingDocuments",
                    Required: true,
                    FileTypes: "pdf,jpeg,jpg,xls,doc,docx,xlsx",
                    RequireReview: true,
                    MatchedTemplateCode: "MissingDocuments",
                },
                {
                    Label: "Documents Confirmation",
                    HelpText: "I agree that the documents provided are the ones that were requested",
                    Type: "checkbox",
                    Name: "ChecklistDecl",
                    MatchedTemplateCode: "ChecklistDecl",
                    Required: true,
                    Options: [{ Label: "I Agree", Value: "I Agree" }],
                },
            ],
            Routes: [{ Name: "Resubmit", ToActivity: "Staff Review", Conditions: [] }],
        },
    ];
}

function escapeHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function pickFieldToken(formFieldNames, candidates, fallback) {
    if (formFieldNames && typeof formFieldNames.has === "function") {
        for (const name of candidates) {
            if (formFieldNames.has(name)) return name;
        }
    }
    return fallback;
}

function buildSandwichGridPermitHtml({ meta, deptLines, sealUrl, permitLabel, town, costToken, workDescToken, hasContractorPicker, formFieldNames }) {
    const appHeaders = (Array.isArray(meta.appDetailsHeaders) && meta.appDetailsHeaders.length >= 6
        ? meta.appDetailsHeaders.slice(0, 6)
        : ["App No.", "Date Issued", "Permit No.", "FEE:$", "Receipt No.", "Date Paid"]
    ).map(escapeHtml);

    const hasMblField = Boolean(formFieldNames?.has?.("SiteMBL"));
    const hasSepMapFields = Boolean(formFieldNames?.has?.("Map"));
    const rawRows = Array.isArray(meta.leftGridRows) && meta.leftGridRows.length > 0
        ? meta.leftGridRows
        : [
            "GIS No.", "Parcel", "Unit No.", "Category", "Project No.", "Permit No.",
            "Est. Cost", "Auth. No.", "Balance Due", "Const. Class", "Use Group",
            "Lot Size", "Zoning", "Units Gained", "Units Lost", "Dig Safe No",
        ];

    const normalizedRows = [];
    for (let i = 0; i < rawRows.length; i++) {
        const lbl = String(rawRows[i] || "").replace(/:\s*$/, "").trim();
        if (!lbl) continue;
        if (!hasSepMapFields && /^map$/i.test(lbl) && /^block$/i.test(String(rawRows[i + 1] || "").replace(/:\s*$/, "").trim())) {
            normalizedRows.push({ label: hasMblField ? "Map Block Lot" : "Parcel", token: hasMblField ? "SiteMBL" : "ParcelID" });
            while (i + 1 < rawRows.length && /^(block|lot)$/i.test(String(rawRows[i + 1] || "").replace(/:\s*$/, "").trim())) {
                i++;
            }
            continue;
        }
        const mapToken = (text) => {
            if (/^gis/i.test(text)) return "GisNo";
            if (/^parcel/i.test(text)) return hasMblField && !formFieldNames?.has?.("ParcelID") ? "SiteMBL" : "ParcelID";
            if (/map.*lot|mbl/i.test(text)) return "SiteMBL";
            if (/^unit/i.test(text)) return "SiteUnitNo";
            if (/^category/i.test(text)) return "Category";
            if (/^project/i.test(text)) return "ProjectNo";
            if (/^permit\s*no/i.test(text)) return "GENERATED_APPLICATION_NUMBER";
            if (/cost/i.test(text)) return costToken;
            if (/auth/i.test(text)) return "AuthNo";
            if (/balance/i.test(text)) return "BalanceDue";
            if (/const.*class/i.test(text)) return "ConstClass";
            if (/use\s*group/i.test(text)) return pickFieldToken(formFieldNames, ["UseGroup", "CurrentUse", "TypeOfOccupancy"], "UseGroup");
            if (/lot\s*size/i.test(text)) return pickFieldToken(formFieldNames, ["LotSize", "LotArea"], "LotSize");
            if (/zoning/i.test(text)) return "SiteZone";
            if (/units?\s*gained/i.test(text)) return "UnitsGained";
            if (/units?\s*lost/i.test(text)) return "UnitsLost";
            if (/dig\s*safe/i.test(text)) return "DigSafeNo";
            return toPascalIdentifier(text);
        };
        normalizedRows.push({ label: lbl, token: mapToken(lbl) });
    }

    const leftRowsHtml = normalizedRows
        .map((r) => `<tr><th>${escapeHtml(r.label)}</th><td>\${${r.token}}</td></tr>`)
        .join("");

    const deptTitle = deptLines[0] || `${town} Building Department`;
    const deptAddrHtml = deptLines.slice(1).map((l) => `<div class='dept-address'>${escapeHtml(l)}</div>`).join("");
    const logoHtml = sealUrl ? `<div><img src='${escapeHtml(sealUrl)}' class='town-logo' alt='Town Seal'/></div>` : "";
    const licPersonExpr = hasContractorPicker ? "${CLICENSESELECTION_CONTACT_NAME} ${ConName}" : "${ConName}";
    const licNumExpr = hasContractorPicker ? "${ConLicNum} ${BusLicNum}" : "${ConLicNum}";
    const titleUpper = (meta.permitTitle || `${permitLabel} Permit`).replace(/\bpermit\b/i, "PERMIT").toUpperCase();
    const fullPermitTitle = /PERMIT/i.test(titleUpper) ? titleUpper : `${titleUpper} PERMIT`;

    const inspBoxes = Array.isArray(meta.inspectionBoxes) && meta.inspectionBoxes.length > 0
        ? `<div class='inspection-wrapper'>${meta.inspectionBoxes.map((b) => `<div class='inspection-box'><div class='inspection-title'>${escapeHtml(b.heading || "Inspections")}</div>${(b.items || []).map((it) => `<div class='inspection-line'>${escapeHtml(it)}:</div>`).join("")}</div>`).join("")}</div>`
        : "";

    const payHeaders = (Array.isArray(meta.paymentHeaders) && meta.paymentHeaders.length >= 6
        ? meta.paymentHeaders.slice(0, 6)
        : ["Permit Type", "Inspector Name", "Receipt No.", "Date Paid", "Check No.", "Total Paid Amount"]
    ).map((h) => h.replace(/:\s*$/, "").trim()).map(escapeHtml);

    return `<html><head><style>*{box-sizing:border-box;}@page{size:auto;margin:6mm;}html,body{margin:0;padding:0;width:100%;font-family:Arial,Helvetica,sans-serif;font-size:10px;line-height:1.15;color:#000;}body{padding:4px;}.permit-page{width:100%;margin:auto;background:#fff;}table{border-collapse:collapse;width:100%;}table,tr,td,th,div{page-break-inside:avoid;}.top-grid th,.top-grid td,.left-grid th,.left-grid td,.bottom-grid th,.bottom-grid td{border:1px solid #000;padding:3px 5px;font-size:9.5px;}.top-grid th,.bottom-grid th{font-weight:bold;text-align:center;}.top-grid td,.bottom-grid td,.left-grid td{color:#8f4d4d;font-style:italic;}.header-inner{display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;}.town-logo{width:72px;height:72px;object-fit:contain;}.dept-title{font-size:15px;font-weight:bold;line-height:20px;}.dept-address{font-size:11px;line-height:15px;}.content-section{display:flex;align-items:flex-start;gap:12px;margin-top:6px;}.left-grid{width:205px;}.left-grid th{width:110px;text-align:left;}.right-side{flex:1;}.commonwealth,.town-title{text-align:center;font-size:13px;font-weight:bold;margin-top:2px;}.permit-title{text-align:center;font-size:17px;font-weight:bold;margin-top:4px;}.permission-title{margin-top:8px;font-size:11px;font-weight:bold;font-style:italic;}.licensed-row{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px;margin-top:6px;margin-bottom:4px;}.licensed-label,.license-text{font-size:11px;font-weight:bold;font-style:italic;}.licensed-value,.license-value{color:#8f4d4d;font-style:italic;}.section-separator{border-bottom:1px solid #000;margin-bottom:8px;}.line-row{margin-top:7px;border-bottom:1px solid #000;padding-bottom:4px;}.line-label{display:inline-block;width:72px;font-size:10px;font-weight:bold;font-style:italic;}.line-value{color:#8f4d4d;font-style:italic;font-size:10px;}.insp-stmt{margin-top:6px;font-size:9.5px;}.dates-row{display:flex;justify-content:space-between;margin-top:10px;font-size:10.5px;}.date-label{font-weight:bold;font-style:italic;}.date-value{margin-left:6px;color:#8f4d4d;font-style:italic;}.work-row{margin-top:8px;font-size:10.5px;}.work-label{font-weight:bold;font-style:italic;}.work-description{color:#8f4d4d;font-style:italic;}.street-note{text-align:center;font-size:9px;font-weight:bold;margin-top:8px;}.inspection-wrapper{display:flex;border:1px solid #000;margin-top:5px;}.inspection-box{flex:1;min-height:55px;padding:4px 6px;font-size:9.5px;}.inspection-box:not(:last-child){border-right:1px solid #000;}.inspection-title{font-size:10.5px;font-weight:bold;text-decoration:underline;margin-bottom:3px;}.inspection-line{line-height:14px;}.warning-section{border:1px solid #000;border-top:none;padding:4px 6px;font-size:9.5px;font-weight:bold;}.footer-note{border:1px solid #000;border-top:none;padding:4px 6px;font-size:9px;}.signature-section{border:1px solid #000;border-top:none;height:46px;position:relative;overflow:hidden;}.signature-image{position:absolute;right:20px;top:3px;width:130px;height:32px;display:flex;align-items:center;justify-content:center;}.signature-image img{max-width:100%;max-height:100%;object-fit:contain;}.signature-name{position:absolute;right:20px;bottom:3px;font-size:9.5px;}</style></head><body><div class='permit-page'><div class='header-inner'>${logoHtml}<div><div class='dept-title'>${escapeHtml(deptTitle)}</div>${deptAddrHtml}</div></div><table class='top-grid'><tr><th>${appHeaders[0]}</th><th>${appHeaders[1]}</th><th>${appHeaders[2]}</th><th>${appHeaders[3]}</th><th>${appHeaders[4]}</th><th>${appHeaders[5]}</th></tr><tr><td>\${APPLICATION_NUMBER}</td><td>\${PermitIssueDate}</td><td>\${GENERATED_APPLICATION_NUMBER}</td><td>\${TOTAL_FEES_PAID}</td><td>\${RECEIPT_NUMBER}</td><td>\${PAID_DATE}</td></tr></table><div class='content-section'><table class='left-grid'>${leftRowsHtml}</table><div class='right-side'>${meta.stateName ? `<div class='commonwealth'>${escapeHtml(meta.stateName)}</div>` : ""}<div class='town-title'>${escapeHtml((meta.townBannerName || `TOWN OF ${town}`).toUpperCase())}</div><div class='permit-title'>${escapeHtml(fullPermitTitle)}</div><div class='permission-title'>PERMISSION IS HEREBY GRANTED TO:</div><div class='licensed-row'><span class='licensed-label'>Licensed Person:</span><span class='licensed-value'>${licPersonExpr}</span><span class='license-text'>License:</span><span class='license-value'>${licNumExpr}</span></div><div class='section-separator'></div><div class='line-row'><span class='line-label'>Owner:</span><span class='line-value'>\${OwnerName}</span></div><div class='line-row'><span class='line-label'>Applicant:</span><span class='line-value'>\${AppName}</span></div><div class='line-row'><span class='line-label'>At:</span><span class='line-value'>\${SiteAddress}</span></div><div class='line-row'><span class='line-label'>Remarks:</span><span class='line-value'>\${GeneralRemark}</span></div>${meta.inspectionStatement ? `<div class='insp-stmt'>${escapeHtml(meta.inspectionStatement)}</div>` : ""}</div></div><div class='dates-row'><div><span class='date-label'>ISSUED ON:</span><span class='date-value'>\${PermitIssueDate}</span></div>${meta.hasAmendedOn !== false ? "<div><span class='date-label'>AMENDED ON:</span><span class='date-value'>${AmendedOn}</span></div>" : ""}<div><span class='date-label'>EXPIRES ON:</span><span class='date-value'>\${ExpiresOn}</span></div></div><div class='work-row'><span class='work-label'>TO PERFORM THE FOLLOWING WORK:</span> <span class='work-description'>\${${workDescToken}}</span></div><div class='street-note'>${escapeHtml(meta.streetNote || "POST THIS CARD SO IT IS VISIBLE FROM THE STREET")}</div>${inspBoxes}${meta.warningText ? `<div class='warning-section'>${escapeHtml(meta.warningText)}</div>` : ""}${meta.footerNote ? `<div class='footer-note'>${escapeHtml(meta.footerNote)}</div>` : ""}<div class='signature-section'><div class='signature-image'>\${PermitIssuer_imagePath}</div><div class='signature-name'>\${PermitIssuer}</div></div><table class='bottom-grid'><tr><th>${payHeaders[0]}</th><th>${payHeaders[1]}</th><th>${payHeaders[2]}</th><th>${payHeaders[3]}</th><th>${payHeaders[4]}</th><th>${payHeaders[5]}</th></tr><tr><td>${escapeHtml(permitLabel)} Permit</td><td>\${INSP_SDL_USER}</td><td>\${RECEIPT_NUMBER}</td><td>\${PAID_DATE}</td><td>\${CheckNo}</td><td>\${TOTAL_FEES_PAID}</td></tr></table></div></body></html>`;
}

function buildMillvilleGridPermitHtml({ meta, deptLines, sealUrl, permitLabel, town, costToken, workDescToken, formFieldNames }) {
    const inspRows = (Array.isArray(meta.inspectionRows) && meta.inspectionRows.length > 0
        ? meta.inspectionRows
        : ["Footing/Foundation", "Rough Frame", "Insulation", "Final"]
    );
    const inspRowsHtml = inspRows
        .map((r, i) => `<tr class='inspection-row'><td>${escapeHtml(r)}</td><td>\${Inspection${i + 1}_By}</td><td>\${Inspection${i + 1}_Date}</td></tr>`)
        .join("");

    const approvalDepts = (Array.isArray(meta.approvalDepts) && meta.approvalDepts.length > 0
        ? meta.approvalDepts
        : ["Building", "Planning", "Assessor", "Electrical", "Fire", "Health", "Plumbing", "Gas", "Water"]
    );
    const approvalRowsHtml = approvalDepts
        .map((d) => {
            const key = String(d || "").replace(/[^a-zA-Z0-9]/g, "") || "Dept";
            return `<tr><td>${escapeHtml(d)}</td><td>\${${key}Approval_By}</td><td>\${${key}Approval_Date}</td></tr>`;
        })
        .join("");

    const deptTitle = deptLines[0] || `${town} Building Department`;
    const deptSubHtml = deptLines.slice(1).map((l, i, arr) => `<div class='${i === arr.length - 1 && /[\d-]{7,}/.test(l) ? "dept-phone" : "dept-address"}'>${escapeHtml(l)}</div>`).join("");
    const useToken = pickFieldToken(formFieldNames, ["CurrentUse", "UseGroup", "TypeOfOccupancy"], "UseGroup");
    const constToken = pickFieldToken(formFieldNames, ["ConstructionType", "ConstType"], "ConstructionType");
    const unitSuffix = formFieldNames?.has?.("SiteUnitNo") ? " (UnitNo.${SiteUnitNo})" : "";
    const hasCslPicker = Boolean(formFieldNames?.has?.("CSLSelection"));
    const cslExpr = hasCslPicker ? "${CSLSelection_PROF_LIC_NUM} ${LCSLicNum}" : "${LCSLicNum}";

    const showContractorRows = meta.hasPEGContractor || (!formFieldNames?.has?.("LCSName") && !hasCslPicker);
    const contractorBlockHtml = showContractorRows
        ? `<div class='flex-row'><div class='field'><span class='label'>Contractor Name :</span><span class='value'>\${BusName} \${ConName}</span></div><div class='field'><span class='label'># :</span><span class='value'>\${ConLicNum} \${BusLicNum}</span></div></div>`
        : `<div class='flex-row'><div class='field'><span class='label'>Lic Const. Sup. :</span><span class='value'>\${LCSName}</span></div><div class='field'><span class='label'># :</span><span class='value'>${cslExpr}</span></div></div>` +
          (formFieldNames?.has?.("HICName") ? `<div class='flex-row'><div class='field'><span class='label'>Home Imp. Contractor :</span><span class='value'>\${HICName}</span></div><div class='field'><span class='label'># :</span><span class='value'>\${HICLicNum}</span></div></div>` : "");

    const buildingSizeHtml = formFieldNames?.has?.("BuildingSizeLength") || formFieldNames?.has?.("BuildingSizeWidth")
        ? `<div class='flex-row'><div class='field'><span class='label'>Building Size :</span></div><div class='field'><span class='label'>Length :</span><span class='value'>\${BuildingSizeLength}</span></div><div class='field'><span class='label'>Width :</span><span class='value'>\${BuildingSizeWidth}</span></div><div class='field'><span class='label'>Height :</span><span class='value'>\${BuildingSizeHeight}</span></div></div>`
        : "";

    const clauses = Array.isArray(meta.footerClauses) && meta.footerClauses.length >= 2
        ? meta.footerClauses
        : [
            "WORK SHALL NOT PROCEED UNTIL THE INSPECTOR HAS APPROVED THE VARIOUS STAGES OF CONSTRUCTION.",
            "PERMIT WILL BECOME NULL AND VOID IF CONSTRUCTION IS NOT STARTED WITHIN SIX MONTHS OF DATE THE PERMIT IS ISSUED AS NOTED ABOVE.",
            "MINIMUM OF THREE CALLED INSPECTIONS REQUIRED FOR ALL CONSTRUCTION WORK: 1. FOUNDATION OR FOOTING. 2. PRIOR TO COVERING STRUCTURAL MEMBERS. READY FOR LATH OR FINISH COVERINGS. 3. FINAL INSPECTION BEFORE OCCUPANCY.",
            "APPROVED PLANS MUST BE RETAINED ON JOB AND THIS CARD POSTED UNTIL FINAL INSPECTION HAS BEEN MADE. WHERE A CERTIFICATE OF OCCUPANCY IS REQUIRED, SUCH BUILDING SHALL NOT BE OCCUPIED UNTIL FINAL INSPECTION HAS BEEN MADE.",
        ];
    const leftClauses = clauses.filter((_, i) => i % 2 === 0).map((c, i) => `<div class='small'${i > 0 ? " style='margin-top:4px;'" : ""}>${escapeHtml(c)}</div>`).join("");
    const rightClauses = clauses.filter((_, i) => i % 2 === 1).map((c, i) => `<div class='small'${i > 0 ? " style='margin-top:4px;'" : ""}>${escapeHtml(c)}</div>`).join("");
    const rawTitle = (meta.permitTitle || `${permitLabel} PERMIT`).toUpperCase();

    return `<html><head><style>@page{size:A4 portrait;margin:3mm;}html,body{margin:0;padding:0;font-family:Arial,Helvetica,sans-serif;font-size:9px;background:#fff;height:100%;}*{box-sizing:border-box;}table{border-collapse:collapse;border-spacing:0;}.permit-page{width:100%;max-height:100%;page-break-inside:avoid;overflow:hidden;}.main-table{width:100%;border:2px solid #000;table-layout:fixed;page-break-inside:avoid;}.main-table>tbody>tr>td{padding:2px;vertical-align:top;}.left-panel{width:41%;vertical-align:top;}.inspection-container{border:1px solid #000;overflow:hidden;}.inspection-table{width:100%;border-collapse:collapse;table-layout:fixed;}.inspection-table th,.inspection-table td{border:1px solid #000;padding:2px 3px;font-size:7.5px;}.inspection-table th{font-size:8px;font-weight:bold;text-align:center;height:20px;}.inspection-title{font-size:9px!important;font-weight:bold!important;text-align:center!important;height:24px!important;}.inspection-row td{height:19px;vertical-align:middle;}.inspection-remarks{height:30px;vertical-align:top;font-size:7.5px!important;padding:2px;}.approvals-container{border:1px solid #000;margin-top:2px;width:100%;}.approvals-title{font-size:9px;font-weight:bold;text-align:center;padding:3px;border-bottom:1px solid #000;}.approvals-table{width:100%;table-layout:fixed;border-collapse:collapse;border-spacing:0;}.approvals-table td{border:1px solid #000!important;height:17px;padding:1px 3px;font-size:7.5px;vertical-align:middle;}.approvals-table td:nth-child(1){width:45%;}.approvals-table td:nth-child(2){width:27.5%;}.approvals-table td:nth-child(3){width:27.5%;}.right-panel{width:59%;vertical-align:top;}.right-top{border:1px solid #000;padding:5px 6px;}.header-section{display:flex;align-items:flex-start;gap:8px;}.header-logo{width:65px;flex-shrink:0;text-align:center;}.header-logo img{width:48px;height:48px;display:block;margin:auto;object-fit:contain;}.dept-section{flex:1;margin-left:2px;}.dept-title{font-size:10px;font-weight:bold;}.dept-address,.dept-phone{font-size:8px;line-height:10px;}.permit-title{text-align:center;margin-top:3px;font-size:13px;font-weight:bold;letter-spacing:.3px;color:#2b3440;}.info-section{padding:4px 2px 0;}.info-row{display:flex;align-items:flex-start;margin-bottom:3px;}.info-label{width:62px;font-size:7.5px;color:#333;flex-shrink:0;}.info-value{font-size:7.5px;color:#9b3f3f;font-style:italic;line-height:1.2;word-break:break-word;border-bottom:1px solid #d9d9d9;}.info-note{text-align:center;font-size:7px;color:#000;margin-top:1px;}.flex-row{display:flex;justify-content:space-between;align-items:flex-start;margin-top:3px;gap:6px;}.field{display:flex;align-items:flex-start;}.label{font-size:7.5px;color:#333;margin-right:3px;white-space:nowrap;}.value{color:#9b3f3f;font-style:italic;font-size:7.5px;}.remarks-section{margin-top:3px;font-size:7.5px;line-height:1.2;}.remarks-value{color:#9b3f3f;font-style:italic;margin-left:3px;word-break:break-word;white-space:pre-wrap;}.remarks-text{margin-top:2px;font-size:7px;color:#333;}.right-bottom{border:1px solid #000;padding:5px 6px;margin-top:2px;}.bottom-columns{width:100%;border-collapse:collapse;table-layout:fixed;}.bottom-columns td{vertical-align:top;padding:0 5px 0 0;}.bottom-columns td:last-child{padding:0 0 0 5px;}.small{font-size:6.5px;line-height:1.2;color:#333;}.permit-details{margin-top:4px;}.permit-detail{font-size:7.5px;margin-bottom:4px;}.red-value{color:#9b3f3f;font-style:italic;font-weight:600;font-size:8px;}.signature-area{text-align:right;margin-top:8px;}.signature-img{width:100px;height:34px;display:flex;align-items:center;justify-content:center;overflow:hidden;margin-left:auto;}.signature-img img{max-width:100%;max-height:100%;object-fit:contain;}.signature-name{font-size:7.5px;text-align:right;margin-top:1px;}.street-note{border-top:1px solid #d9d9d9;border-bottom:1px solid #d9d9d9;margin-top:4px;padding:3px 0;text-align:center;font-size:7.5px;color:#333;}.foot-note{margin-top:3px;font-size:6.5px;line-height:1.2;font-weight:bold;}</style></head><body><div class='permit-page'><table class='main-table'><tr><td class='left-panel'><div class='inspection-container'><table class='inspection-table'><colgroup><col style='width:62%'><col style='width:19%'><col style='width:19%'></colgroup><tr><th colspan='3' class='inspection-title'>INSPECTION RECORD</th></tr><tr><th>INSPECTION</th><th>BY</th><th>DATE</th></tr>${inspRowsHtml}<tr><td colspan='3' class='inspection-remarks'>Remarks :<span class='remarks-value'>\${InspectionRemark}</span></td></tr></table></div><div class='approvals-container'><div class='approvals-title'>FINAL APPROVALS</div><table class='approvals-table'>${approvalRowsHtml}</table></div></td><td class='right-panel'><div class='right-top'><div class='header-section'>${sealUrl ? `<div class='header-logo'><img src='${escapeHtml(sealUrl)}' alt='Town Seal'></div>` : ""}<div class='dept-section'><div class='dept-title'>${escapeHtml(deptTitle)}</div>${deptSubHtml}</div></div><div class='permit-title'>${escapeHtml(rawTitle)}</div><div class='info-section'><div class='info-row'><div class='info-label'>Is issued to:</div><div style='flex:1;'><div class='info-value'>\${AppName}</div></div><div class='info-label' style='margin-left:6px;'>Telephone:</div><div style='flex:1;'><div class='info-value'>\${AppPhone}</div></div></div><div class='info-row'><div class='info-label'>to</div><div style='flex:1;'><div class='info-value'>\${${workDescToken}}</div><div class='info-note'>(build, alter, demolish)</div></div></div><div class='info-row'><div class='info-label'>at:</div><div class='info-value' style='border:0;'>\${SiteAddress}${unitSuffix}</div></div><div class='flex-row'><div class='field'><span class='label'>HomeOwner:</span><span class='value'>\${OwnerName}</span></div><div class='field'><span class='label'>HomeOwner Telephone:</span><span class='value'>\${OwnerPhone}</span></div></div><div class='flex-row'><div class='field'><span class='label'>Zoning :</span><span class='value'>\${SiteZone}</span></div><div class='field'><span class='label'>MapBlockLot :</span><span class='value'>\${SiteMBL}</span></div></div><div class='flex-row'><div class='field'><span class='label'>Use Group:</span><span class='value'>\${${useToken}}</span></div><div class='field'><span class='label'>Construction Type :</span><span class='value'>\${${constToken}}</span></div></div><div class='flex-row'><div class='field'><span class='label'>Construction cost ($) :</span><span class='value'>\${${costToken}}</span></div></div>${contractorBlockHtml}${buildingSizeHtml}<div class='remarks-section'><span class='label'>Remarks :</span><span class='remarks-value'>\${GeneralRemark}</span>${meta.guarantyNotice ? `<div class='remarks-text'>${escapeHtml(meta.guarantyNotice)}</div>` : ""}</div></div></div><div class='right-bottom'><table class='bottom-columns'><tr><td>${leftClauses}</td><td>${rightClauses}</td></tr><tr><td><div class='permit-details'><div class='permit-detail'>Permit No.: <span class='red-value'>\${GENERATED_APPLICATION_NUMBER}</span></div><div class='permit-detail'>Fee($): <span class='red-value'>\${TOTAL_FEES_PAID}</span></div></div></td><td><div class='permit-details'><div class='permit-detail'>Date Issued : <span class='red-value'>\${PermitIssueDate}</span></div><div class='signature-area'><div class='signature-img'>\${PermitIssuer_imagePath}</div><div class='signature-name'>\${PermitIssuer}</div></div></div></td></tr></table><div class='street-note'>${escapeHtml(meta.streetPostNote || "POST THIS CARD SO IT IS VISIBLE FROM THE STREET")}</div>${meta.bottomNote ? `<div class='foot-note'>${escapeHtml(meta.bottomNote)}</div>` : ""}</div></td></tr></table></div></body></html>`;
}

function buildPembrokeBuildingPermitHtml({ meta, deptLines, sealUrl, permitLabel, inspectionItemsField, costToken, workDescToken, hasContractorPicker }) {
    const deptHtml = deptLines.map((l, i) => `<div style='${i === 0 ? "font-weight:bold;font-size:12px;" : "font-size:9.5px;"}'>${escapeHtml(l)}</div>`).join("");
    const inspSubcat = escapeHtml(meta.inspectionHeading || "Building");
    const conNameExpr = hasContractorPicker ? "${BusName} ${CLICENSESELECTION_CONTACT_NAME} ${ConName}" : "${BusName} ${ConName}";
    const conLicExpr = "${BusLicNum} ${ConLicNum}";
    const normalNotes = (meta.noticeParagraphs?.normal || [
        "This permit shall be deemed abandoned and invalid unless the work authorized by this permit is commenced within six months after issuance.",
        "The Building Inspector may grant one or more extensions not to exceed six months each upon written request.",
        "All work authorized by this permit shall conform to the approved application, the State Building Code, and approved construction documents.",
        "Address numbers must be on the house/building at the time of inspections and must be visible from the street.",
        "Please note that electrical and plumbing/gas permits must be obtained separately from Building permits.",
    ]).map((p) => `<p class='clause'>${escapeHtml(p)}</p>`).join("");
    const boldNotes = (meta.noticeParagraphs?.bold || [
        "Permit shall be posted and protected for duration of project.",
        "Building plans shall be available on site at all times.",
        "All requests for inspections shall be made a minimum of 24 hours in advance.",
    ]).map((p) => `<div class='bold-note'>${escapeHtml(p)}</div>`).join("");
    const inspLineHtml = meta.noticeParagraphs?.inspectionLine
        ? `<div class='insp-line'>${escapeHtml(meta.noticeParagraphs.inspectionLine)}</div>`
        : "";

    return `<!DOCTYPE html><html lang='en'><head><meta charset='UTF-8'><style>*{box-sizing:border-box;}@page{size:letter portrait;margin:7mm;}html,body{margin:0;padding:0;font-family:Arial,Helvetica,sans-serif;font-size:9.5px;line-height:1.25;color:#111;}.permit{width:100%;border:1px solid #222;padding:8px;}.layout{width:100%;border-collapse:collapse;table-layout:fixed;}.left-col{width:66%;vertical-align:top;padding-right:8px;}.right-col{width:34%;vertical-align:top;border:1px solid #222;padding:6px 8px;}.header-wrap{display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:8px;}.seal{width:72px;height:72px;object-fit:contain;}.top-band{width:100%;border-collapse:collapse;margin-bottom:8px;}.top-band td{vertical-align:top;padding:2px 4px;}.summary-box{width:46%;font-size:9px;}.summary-box div{margin-bottom:3px;}.summary-val{color:#a00000;font-style:italic;border-bottom:1px solid #222;display:inline-block;min-width:90px;}.title-box{width:54%;text-align:center;font-size:19px;font-weight:bold;vertical-align:middle!important;}.fields-tbl{width:100%;border-collapse:collapse;margin-bottom:8px;}.fields-tbl td{padding:4px 3px;vertical-align:bottom;}.lbl{font-weight:normal;white-space:nowrap;}.val{border-bottom:1px solid #222;color:#a00000;font-style:italic;padding:2px 4px;}.sig-wrap{text-align:right;margin-top:10px;}.sig-img{height:34px;display:flex;justify-content:flex-end;align-items:center;}.sig-img img{max-height:34px;max-width:150px;object-fit:contain;}.sig-name{font-size:9px;color:#a00000;font-style:italic;}.sig-lbl{font-weight:bold;font-size:9px;border-top:1px solid #222;display:inline-block;padding-top:2px;margin-top:2px;}.insp-title{font-size:12px;font-weight:bold;text-align:center;margin-bottom:4px;}.insp-sub{font-size:10px;font-weight:bold;text-align:center;margin-bottom:6px;}.insp-items{color:#a00000;font-style:italic;line-height:1.5;overflow-wrap:anywhere;}.notices{border-top:1px solid #222;margin-top:8px;padding-top:6px;}.clause{margin:0 0 4px;font-size:8.5px;line-height:1.3;}.bold-note{text-align:center;font-weight:bold;font-size:9.5px;margin-top:4px;}.insp-line{text-align:center;font-weight:bold;font-size:11px;margin-top:6px;}</style></head><body><main class='permit'><table class='layout'><tr><td class='left-col'><div class='header-wrap'>${sealUrl ? `<img class='seal' src='${escapeHtml(sealUrl)}' alt='Town Seal'>` : ""}<div>${deptHtml}</div></div><table class='top-band'><tr><td class='summary-box'><div><b>Permit Number</b> <span class='summary-val'>\${GENERATED_APPLICATION_NUMBER}</span></div><div>Fee Paid <span class='summary-val'>\${TOTAL_FEES_PAID}</span></div><div>Construction Cost <span class='summary-val'>\${${costToken}}</span></div></td><td class='title-box'>${escapeHtml((meta.permitTitle || `${permitLabel} PERMIT`).toUpperCase())}</td></tr></table><table class='fields-tbl'><tr><td class='lbl' style='width:20%;'>This Certifies that</td><td class='val' style='width:34%;'>\${AppName}</td><td class='lbl' style='width:20%;'>Expiration Date</td><td class='val' style='width:26%;'>\${ExpiresOn}</td></tr><tr><td class='lbl'>has permission to erect on</td><td class='val'>\${SiteAddress}</td><td class='lbl'>Map Block Lot</td><td class='val'>\${SiteMBL}</td></tr><tr><td class='lbl'>as follows</td><td class='val' colspan='3'>\${${workDescToken}}</td></tr><tr><td class='lbl'>Contractor Name</td><td class='val' colspan='3'>${conNameExpr}</td></tr><tr><td class='lbl'>Contractor License Number</td><td class='val'>${conLicExpr}</td><td class='lbl'>Issue Date</td><td class='val'>\${PermitIssueDate}</td></tr></table><div class='sig-wrap'><div class='sig-img'>\${PermitIssuer_imagePath}</div><div class='sig-name'>\${PermitIssuer}</div><div class='sig-lbl'>${escapeHtml(meta.signatureLabel || "Code Enforcement Officers Signature")}</div></div></td><td class='right-col'><div class='insp-title'>Required Inspections</div><div class='insp-sub'>${inspSubcat}</div><div class='insp-items'>\${${inspectionItemsField}}</div></td></tr></table><div class='notices'>${normalNotes}${boldNotes}${inspLineHtml}</div></main></body></html>`;
}

/**
 * Generate clean standalone MigrationHTMLTemplate matched to the scraped #PrintForm layout
 * for each town (Sandwich, Millville, Pembroke Building, Pembroke Mechanical/Plumbing, etc.),
 * mapped to actual workflow form field tokens (${...}).
 */
function buildPermitPrintTemplateHtml({ issueData, permitLabel, town, department, inspectionItemsField, formFieldNames, townMeta = null }) {
    const rawHtml = String(issueData?.printHtml || "").trim();
    const isAlreadyCleanTokenizedTemplate =
        Boolean(rawHtml) &&
        !/<form[^>]+id=["'](?:IssuePermit|ResidentialIssuePermit|BuildingIssuePermit|IssuePermitform1)["']/i.test(rawHtml) &&
        !/\bcol-md-\d/i.test(rawHtml) &&
        /\$\{[A-Za-z0-9_]+\}/.test(rawHtml);
    if (isAlreadyCleanTokenizedTemplate) {
        return rawHtml;
    }

    const meta = issueData?.printTemplateMeta || {};
    const effectiveSealUrl = meta.sealUrl || townMeta?.sealUrl || "";
    const effectiveDeptLines =
        Array.isArray(meta.departmentLines) && meta.departmentLines.length > 0
            ? meta.departmentLines
            : Array.isArray(townMeta?.departmentLines) && townMeta.departmentLines.length > 0
                ? townMeta.departmentLines
                : [`${town} ${department} Department`];

    const costToken = pickFieldToken(formFieldNames, ["EstimatedCost", "ConstructionCost", "TotalCost"], "EstimatedCost");
    const workTypeToken = pickFieldToken(formFieldNames, ["TypeOfWork", "Construction", "WorkType"], "TypeOfWork");
    const workDescToken = pickFieldToken(formFieldNames, ["BriefDescription", "WorkDescription", "ProjectDescription"], "BriefDescription");
    const occToken = pickFieldToken(formFieldNames, ["TypeOfOccupancy", "OccupancyType", "Occupancy"], "TypeOfOccupancy");
    const hasContractorPicker = Boolean(formFieldNames && formFieldNames.has("CLicenseSelection"));

    if (meta.layoutKind === "sandwich_grid") {
        return buildSandwichGridPermitHtml({
            meta,
            deptLines: effectiveDeptLines,
            sealUrl: effectiveSealUrl,
            permitLabel,
            town,
            costToken,
            workDescToken,
            hasContractorPicker,
            formFieldNames,
        });
    }
    if (meta.layoutKind === "millville_residential") {
        return buildMillvilleGridPermitHtml({
            meta,
            deptLines: effectiveDeptLines,
            sealUrl: effectiveSealUrl,
            permitLabel,
            town,
            costToken,
            workDescToken,
            formFieldNames,
        });
    }
    if (meta.layoutKind === "pembroke_building") {
        return buildPembrokeBuildingPermitHtml({
            meta,
            deptLines: effectiveDeptLines,
            sealUrl: effectiveSealUrl,
            permitLabel,
            inspectionItemsField,
            costToken,
            workDescToken,
            hasContractorPicker,
        });
    }

    const deptLines = effectiveDeptLines.map(escapeHtml).join("<br>");
    const sealCellHtml = effectiveSealUrl
        ? `<td class='seal-cell'><img class='seal' src='${escapeHtml(effectiveSealUrl)}' alt='Town of ${escapeHtml(town)} Seal'></td>`
        : "";

    const rawSubcat = meta.inspectionHeading || permitLabel.replace(/\bpermit$/i, "").replace(/^(commercial|residential)\s+/i, "").trim() || department;
    const inspectionSubcat = escapeHtml((rawSubcat || permitLabel).toUpperCase());
    const normalizedPermitTitle = /\bpermit$/i.test(permitLabel) ? permitLabel.toUpperCase() : `${permitLabel.toUpperCase()} PERMIT`;

    const hasOccupancyRow = meta.hasTypeOfOccupancy !== false || (formFieldNames && formFieldNames.has(occToken));

    const contractorNameSpans = hasContractorPicker
        ? "<span>${BusName}</span><span>${CLICENSESELECTION_CONTACT_NAME}</span><span>${ConName}</span>"
        : "<span>${BusName}</span><span>${ConName}</span>";

    const plumbingRows = meta.hasPlumbingSection
        ? `<tr><td class='label'>Sewer</td><td class='value'>\${Sewer}</td><td class='label'>Septic</td><td class='value'>\${Septic}</td></tr>`
        : "";

    const occupancyCells = hasOccupancyRow
        ? `<td class='label'>Type of Occupancy</td><td class='value'>\${${occToken}}</td>`
        : `<td class='label'>Issued On</td><td class='value'>\${PermitIssueDate}</td>`;

    const declarationText = escapeHtml(
        meta.declarationText ||
        `The recipient of this permit accepts this permit on the condition that, as owner or as agent of the owner, he/she agrees to comply with all Building & Zoning Ordinances of the Town of ${town} and State Statutes regarding the use, occupancy, and type of building to be constructed, added to, or altered. Additional conditions listed below:`
    );
    const noticeText = escapeHtml(
        meta.noticeText ||
        "All permits approved are subject to inspections performed by a representative of this office. Requests for inspections must be made at least 24 hours in advance."
    );
    const signatureLabel = escapeHtml(meta.signatureLabel || "Code Enforcement Officer Signature");
    const payHeaders = Array.isArray(meta.paymentHeaders) && meta.paymentHeaders.length >= 4
        ? meta.paymentHeaders.slice(0, 4).map(escapeHtml)
        : ["Date Paid", "Amount Paid", "Receipt No.", "Pay Type"];

    return `<!DOCTYPE html><html lang='en'><head><meta charset='UTF-8'><style>*{box-sizing:border-box;}@page{size:letter portrait;margin:7mm;}html,body{margin:0;padding:0;width:100%;font-family:Arial,Helvetica,sans-serif;font-size:9px;line-height:1.2;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact;}body{padding:0;}.permit{width:100%;margin:0 auto;}.header{width:100%;border-collapse:collapse;table-layout:fixed;margin-bottom:4px;}.header td{border:0;vertical-align:top;padding:2px;}.seal-cell{width:78px;text-align:center;}.seal{width:68px;height:68px;object-fit:contain;}.department{font-size:10px;line-height:1.5;font-weight:bold;padding-left:4px!important;}.inspection{width:32%;border:1px solid #222!important;padding:5px 8px!important;}.inspection h2{font-size:12px;text-align:center;margin:2px 0 7px;}.inspection .subcat{font-weight:bold;text-align:center;margin:2px 0 4px;}.inspection .items{font-style:italic;color:#a00000;line-height:1.5;overflow-wrap:anywhere;}.title{font-weight:bold;font-size:19px;text-align:center;margin:3px 0 7px;}.details{width:100%;table-layout:fixed;border-collapse:collapse;margin-bottom:7px;}.details td{padding:3px 4px;vertical-align:bottom;}.details .label{width:16%;white-space:nowrap;}.details .value{width:34%;border-bottom:1px solid #222;color:#a00000;font-style:italic;overflow-wrap:anywhere;word-break:normal;}.details .wide-value{width:84%;}.owners{width:100%;table-layout:fixed;border-collapse:collapse;margin:4px 0 7px;}.owners th,.owners td{padding:3px 4px;text-align:left;overflow-wrap:anywhere;}.owners th{border-bottom:1px solid #222;font-weight:normal;}.owners td{color:#a00000;font-style:italic;}.contractors{width:100%;table-layout:fixed;border-collapse:collapse;margin:5px 0 8px;font-size:8px;}.contractors th,.contractors td{border:1px solid #222;padding:3px 4px;vertical-align:top;overflow-wrap:anywhere;word-wrap:break-word;word-break:break-word;overflow:hidden;}.contractors th{text-align:left;font-weight:bold;}.contractors td{color:#a00000;font-style:italic;}.contractors .company{width:20%;}.contractors .address{width:20%;}.contractors .phone{width:10%;}.contractors .email{width:19%;}.contractors .lictype{width:12%;}.contractors .licno{width:8%;}.contractors .expiry{width:11%;}.flow span{display:block;overflow-wrap:anywhere;}.declaration{margin:7px 0 0;padding:5px 2px 6px;border-bottom:1px solid #222;line-height:1.35;}.conditions{min-height:20px;padding:5px 2px;border-bottom:1px solid #222;color:#a00000;font-style:italic;overflow-wrap:anywhere;}.notice{text-align:center;font-weight:bold;margin:8px 0 6px;}.footer{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:3px;}.footer td{padding:3px;vertical-align:bottom;}.footer>tbody>tr>td:last-child{padding-right:0;}.signature{width:34%;}.signature-image{height:28px;max-width:95%;overflow:hidden;display:block;margin:0 auto 2px;text-align:center;}.signature-image img{max-height:28px;max-width:100%;width:auto;height:auto;object-fit:contain;display:inline-block;}.signature-line{border-bottom:1px solid #222;height:22px;text-align:center;color:#a00000;font-style:italic;overflow-wrap:anywhere;}.signature-label{text-align:center;font-size:8px;}.issue-date{margin-top:5px;}.payments{width:100%;border-collapse:collapse;table-layout:fixed;font-size:8px;}.payments th,.payments td{border:1px solid #222;padding:3px 4px;text-align:center;overflow-wrap:break-word;word-break:normal;}.payments .c-date{width:34%;}.payments .c-amt{width:20%;}.payments .c-rcpt{width:24%;}.payments .c-type{width:22%;}.payments th{font-weight:bold;}.payments td{color:#a00000;font-style:italic;}.keep{page-break-inside:avoid;break-inside:avoid;}</style></head><body><main class='permit'><table class='header'><tr>${sealCellHtml}<td class='department'>${deptLines}</td><td class='inspection'><h2>Required Inspections</h2><div class='subcat'>${inspectionSubcat}</div><div class='items'>\${${inspectionItemsField}}</div></td></tr></table><div class='title'>${escapeHtml(normalizedPermitTitle)}</div><table class='details'><tr><td class='label'>Permit No.</td><td class='value'>\${GENERATED_APPLICATION_NUMBER}</td><td class='label'>Construction Cost</td><td class='value'>\${${costToken}}</td></tr><tr><td class='label'>Building Location</td><td class='value wide-value' colspan='3'>\${SiteAddress}</td></tr><tr><td class='label'>Map Block Lot</td><td class='value'>\${SiteMBL}</td><td class='label'>Expiration Date</td><td class='value'>\${ExpiresOn}</td></tr><tr><td class='label'>Applicant Name</td><td class='value'>\${AppName}</td>${occupancyCells}</tr><tr><td class='label'>Type of Work</td><td class='value' colspan='3'>\${${workTypeToken}}</td></tr><tr><td class='label'>Work Description</td><td class='value' colspan='3'>\${${workDescToken}}</td></tr>${plumbingRows}</table><table class='owners'><tr><th>Owner Name</th><th>Address</th><th>Phone No.</th></tr><tr><td>\${OwnerName}</td><td>\${OwnerAddress}, \${OwnerCity}, \${OwnerState} \${OwnerZip}</td><td>\${OwnerPhone}</td></tr></table><table class='contractors'><thead><tr><th class='company'>Contractor / Company Name</th><th class='address'>Address</th><th class='phone'>Phone No.</th><th class='email'>Email</th><th class='lictype'>Lic. Type</th><th class='licno'>Lic. No.</th><th class='expiry'>Lic. Exp.</th></tr></thead><tbody><tr><td class='flow'>${contractorNameSpans}</td><td class='flow'><span>\${ConAddress}</span><span>\${ConCity}, \${ConState} \${ConZip}</span></td><td>\${ConPhone}</td><td>\${ConEmail}</td><td class='flow'><span>\${BusLicType}</span><span>\${ConLicType}</span></td><td class='flow'><span>\${BusLicNum}</span><span>\${ConLicNum}</span></td><td class='flow'><span>\${BusLicExpDate}</span><span>\${ConLicExpDate}</span></td></tr></tbody></table><div class='declaration'>${declarationText}</div><div class='conditions'>&nbsp;</div><div class='notice'>${noticeText}</div><table class='footer'><tr><td class='signature'><div class='signature-image'>\${PermitIssuer_imagePath}</div><div class='signature-line'>\${PermitIssuer}</div><div class='signature-label'>${signatureLabel}</div><div class='issue-date'>Date Issued: <span style='color:#a00000;font-style:italic'>\${PermitIssueDate}</span></div></td><td><table class='payments'><tr><th class='c-date'>${payHeaders[0]}</th><th class='c-amt'>${payHeaders[1]}</th><th class='c-rcpt'>${payHeaders[2]}</th><th class='c-type'>${payHeaders[3]}</th></tr><tr><td>\${PAID_DATE}</td><td>\${TOTAL_FEES_PAID}</td><td>\${RECEIPT_NUMBER}</td><td></td></tr></table></td></tr></table></main></body></html>`;
}

/** Build Assign Inspector, Issue Permit, Generate Application Number, Print Template, and Permit Issued Email. */
function buildIssuePermitActivities(issueData, permitLabel, town, department, footerName, nextActivityName, includeDeniedNodes, formFieldNames, opts = {}) {
    if (!issueData) return [];

    const printActivityName = /\bpermit$/i.test(permitLabel) ? permitLabel : `${permitLabel} Permit`;
    const prefix = inferTradePrefix(permitLabel, issueData.permitPrefix);
    const numberPrefixCriteria = JSON.stringify([
        {
            Value: `"${prefix}" & RIGHT(\${CURRENT_YEAR},2) & "-"`,
            IsOtherwise: true,
            Group: { Conditions: [] },
        },
    ]);

    const inspectionItemsField = `${toPascalIdentifier(permitLabel)}InspectionItems`;
    const printHtml = buildPermitPrintTemplateHtml({
        issueData,
        permitLabel,
        town,
        department,
        inspectionItemsField,
        formFieldNames,
        townMeta: opts.townMeta || null,
    });

    const activities = [
        {
            ActivityName: "Assign Inspector(Optional)",
            Type: "optional-complete",
            RoleName: "Building Staff - No Payment",
            Category: "Inspections",
            HelpText: null,
            VisibleToApplicant: false,
            Routes: [{ Name: "Route Optional to Complete", ToActivity: "Assign Inspector", Conditions: [] }],
        },
        {
            ActivityName: "Assign Inspector",
            Category: "Inspections",
            Type: "form",
            RoleName: "Building Staff - No Payment",
            Description: "Assign Inspector",
            VisibleToApplicant: false,
            Fields: [
                {
                    Name: "AssignedInspector",
                    Label: "Assign Inspector",
                    Type: "dropdown",
                    Required: false,
                    CustomListName: `Inspectors - ${permitLabel}`,
                    MatchedTemplateCode: "AssignedInspector",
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
            Subject: "Permit Issued",
            Body: "<p>Dear ${AppName},</p><p>Your payment has been received and your permit has been successfully issued.</p><p>Please find the approved permit attached to this email. Keep a copy of the permit available at the construction site at all times during work.</p>",
            EmailFooterName: footerName,
            SendEmailToApplicant: true,
            Attachments: [{ PrintTemplateActivityName: printActivityName, Type: "printtemplate" }],
            Routes: opts.includeAmendment
                ? [
                    {
                        Name: "Route to Amendment to Existing Permit (Optional)",
                        ToActivity: "Amendment to Existing Permit (Optional)",
                        Conditions: [],
                    },
                    {
                        Name: `Route to ${nextActivityName}`,
                        ToActivity: nextActivityName,
                        Conditions: [],
                    },
                ]
                : [{ Name: "Continue", ToActivity: nextActivityName, Conditions: [] }],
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

/** Build Permit Amendment track (Optional -> Form -> Amendment List -> Sign-offs -> Fee -> Payment -> Amended Permit -> Loop). */
function buildAmendmentActivities(signOffDepts, permitLabel, department, footerName, printHtml, endActivityName = "End") {
    const cleanDepts = Array.from(new Set((signOffDepts || []).map((d) => String(d).trim()).filter(Boolean)));
    const depts = cleanDepts.length > 0 ? cleanDepts : ["Building"];
    const deptOptions = depts.map((d) => ({ Label: d, Value: d }));

    const activities = [
        {
            ActivityName: "Amendment to Existing Permit (Optional)",
            Category: "Review and Approval",
            Type: "optional-complete",
            RoleName: "Reviewer",
            VisibleToApplicant: true,
            Routes: [{ Name: "Continue to Amendment to Existing Permit", ToActivity: "Amendment to Existing Permit", Conditions: [] }],
        },
        {
            ActivityName: "Amendment to Existing Permit",
            Type: "form",
            RoleName: "Building Staff - No Payment",
            Category: "Amendment",
            Description: `Record an amendment to an existing ${permitLabel} permit.`,
            VisibleToApplicant: false,
            Fields: [
                {
                    Label: "Amendment Description",
                    Name: "AmendmentDesc",
                    MatchedTemplateCode: "AmendmentDesc",
                    Type: "textarea",
                    Required: false,
                    DBField: "",
                    DBTable: "",
                    HelpText: "Describe the changes requested for the existing permit.",
                },
                {
                    Label: "Amendment Date",
                    Name: "AmendDate",
                    MatchedTemplateCode: "AmendDate",
                    Type: "date",
                    Required: false,
                    DBField: "",
                    DBTable: "",
                },
                {
                    Label: "Amended Cont Cost ($)",
                    Type: "currency",
                    HelpText: "Amended Construction Cost ($)",
                    Name: "AmendedConstructionCost",
                    Required: false,
                    DBField: null,
                    DBTable: null,
                    MinValue: 0,
                    MinLength: 0,
                    MatchedTemplateCode: "AmendedConstructionCost",
                },
            ],
            Routes: [{ Name: "Submit", ToActivity: "Amendment List", Conditions: [] }],
        },
        {
            ActivityName: "Amendment List",
            Category: "Amendment",
            RoleName: "Building Staff - No Payment",
            Fields: [
                {
                    Label: "Sign-off List",
                    Type: "checkbox",
                    Name: "AssignAmendmentSignOff",
                    Required: false,
                    DBField: null,
                    DBTable: null,
                    MinValue: 0,
                    MinLength: 0,
                    MatchedTemplateCode: "AssignAmendmentSignOff",
                    Options: deptOptions,
                },
                {
                    Label: "Date Assigned",
                    Type: "today",
                    AllowEdit: false,
                    Name: "DateSignoffAssigned",
                    Required: false,
                    DBField: null,
                    DBTable: null,
                    MatchedTemplateCode: "DateSignoffAssigned",
                },
            ],
            Routes: [
                ...depts.map((dept) => ({
                    Name: `${dept} Email Route`,
                    ToActivity: `${dept} Amendment Email`,
                    Conditions: [{ Field: "AssignAmendmentSignOff", Operator: "CONTAINS", Value: dept }],
                })),
                {
                    Name: "Amendment Condition",
                    ToActivity: "Amendment Fee",
                    IsOtherwise: true,
                    Conditions: [],
                },
            ],
        },
    ];

    for (const dept of depts) {
        activities.push(
            {
                ActivityName: `${dept} Amendment Email`,
                Type: "email",
                Description: `Send amendment review email to ${dept}`,
                RoleRecipients: [`${dept} Sign-off`],
                To: [],
                CC: [],
                BCC: [],
                Subject: "Amendment Sign-off Required (${WORKFLOW_NAME})",
                Body: "<p>An amendment has been requested for an existing permit. Please review and approve.</p>",
                EmailFooterName: footerName,
                Routes: [{ Name: `${dept} Route`, ToActivity: `${dept} Amendment`, Conditions: [] }],
            },
            {
                ActivityName: `${dept} Amendment`,
                Category: "Amendment",
                Type: "signoff",
                RoleName: `${dept} Sign-off`,
                Fields: [],
                Routes: [{ Name: "Route to Amendments Complete Email", ToActivity: "Amendments Complete Email", Conditions: [] }],
            }
        );
    }

    activities.push(
        {
            ActivityName: "Amendments Complete Email",
            Type: "email",
            Description: "Amendment review completion notification",
            RoleRecipients: ["Building Staff - No Payment"],
            EmailFooterName: footerName,
            To: [],
            CC: [],
            BCC: [],
            Subject: "Amendment Review Complete",
            Body: "<p>All department reviews for the amendment are complete.</p>",
            Routes: [{ Name: "Route to Amendment Fee", ToActivity: "Amendment Fee", Conditions: [] }],
            Fields: [],
        },
        {
            ActivityName: "Amendment Fee",
            Category: "Amendment",
            Type: "form",
            RoleName: "Building Staff - Payment",
            Description: "Configure amendment fee before payment",
            Fields: [
                {
                    Name: "AmendmentFeeTotal",
                    Label: "Amendment Fee",
                    MatchedTemplateCode: "AmendmentFeeTotal",
                    Type: "fee",
                    FeeRecipient: department,
                    FeeRecipientMode: "FromList",
                    PaymentAccountName: "UniBank",
                    AllowEdit: true,
                    Required: true,
                    FormulaOutputs: [{ Value: "0", IsOtherwise: true }],
                },
            ],
            Routes: [{ Name: "Route to Amendment Payment", ToActivity: "Amendment Payment", Conditions: [] }],
        },
        {
            ActivityName: "Amendment Payment",
            Type: "payment",
            Category: "Amendment",
            AutoContinue: true,
            AllowMultiplePayments: true,
            Description: "Collect amendment fees",
            Fields: [],
            Routes: [{ Name: "Payment Complete", ToActivity: "Amended Permit", Conditions: [] }],
        },
        {
            ActivityName: "Amended Permit",
            Type: "printtemplate",
            Category: "Issue Permit",
            RoleName: "Building Staff - No Payment",
            Description: `Generate the amended ${permitLabel} permit document.`,
            AutoContinue: true,
            VisibleToApplicant: true,
            DocumentNameFormula: [{ Value: "Amended Permit", IsOtherwise: true }],
            MigrationHTMLTemplate: printHtml,
            Fields: [],
            Routes: [{ Name: "Complete", ToActivity: "Amended Permit Issued Email", Conditions: [] }],
        },
        {
            ActivityName: "Amended Permit Issued Email",
            Type: "email",
            Subject: "Amended Permit Issued",
            Body: "<p>Dear ${AppName},</p><p>Your Amended Permit has been successfully issued. Please find the Amended Permit attached to this email.</p>",
            EmailFooterName: footerName,
            SendEmailToApplicant: true,
            Attachments: [{ PrintTemplateActivityName: "Amended Permit", Type: "printtemplate" }],
            To: [],
            CC: [],
            BCC: [],
            RoleRecipients: [],
            Routes: [{ Name: "Continue", ToActivity: "Additional Amendments", Conditions: [] }],
        },
        {
            ActivityName: "Additional Amendments",
            Type: "form",
            Category: "Amendment",
            RoleName: "Building Staff - No Payment",
            Fields: [
                {
                    Label: "Add another Amendment?",
                    Type: "radio",
                    Name: "AdditionalAmendments",
                    Required: true,
                    DBField: null,
                    DBTable: null,
                    MatchedTemplateCode: "AdditionalAmendments",
                    Options: [
                        { Label: "Yes", Value: "Yes" },
                        { Label: "No", Value: "No" },
                        { Label: "May be", Value: "May be" },
                    ],
                },
            ],
            Routes: [
                {
                    Name: "Go to Optional Amendment",
                    RouteActivity: "Amendment or End",
                    ToActivity: "Amendment to Existing Permit (Optional)",
                    LogicalOperator: "ANY",
                    Conditions: [
                        { Field: "AdditionalAmendments", Operator: "CONTAINS", Value: "Yes" },
                        { Field: "AdditionalAmendments", Operator: "CONTAINS", Value: "May be" },
                    ],
                },
                {
                    Name: `Go to ${endActivityName}`,
                    RouteActivity: "Amendment or End",
                    ToActivity: endActivityName,
                    IsOtherwise: true,
                    Conditions: [],
                },
            ],
        }
    );

    return activities;
}

/** Build Certificate of Occupancy print HTML dynamically from scraped PermitEyes CO DOM. */
function buildDynamicCOPrintTemplateHtml(coData, fallbackPrintMeta, town, department, formFieldNames) {
    const meta = coData || {};
    const sealUrl = meta.sealUrl || fallbackPrintMeta?.sealUrl || "";
    const deptLines = (meta.departmentLines?.length ? meta.departmentLines : fallbackPrintMeta?.departmentLines) || [
        `Town of ${town}`,
        `${department} Department`,
    ];
    const hasField = (n) => formFieldNames instanceof Set && formFieldNames.has(n);
    const controls = meta.controls || [];
    const coNumCtrl = controls.find((c) => /UseAndOccupancy|CONumber/i.test(c.name || c.id || ""));
    const coNumName = coNumCtrl ? (coNumCtrl.name || coNumCtrl.id) : "CONumber";
    const dateCtrl = controls.find((c) => c.isDatePicker || /IssueDate/i.test(c.name || c.id || ""));
    const dateName = dateCtrl ? (dateCtrl.name || dateCtrl.id) : "COIssueDate";
    const sigCtrl = controls.find((c) => c.tag === "select" || /Signature|Issuer/i.test(c.name || c.id || ""));
    const sigName = sigCtrl ? (sigCtrl.name || sigCtrl.id) : "COCSignature";

    const midControls = controls.filter((c) => {
        const n = c.name || c.id || "";
        return n && n !== coNumName && n !== dateName && n !== sigName;
    });

    const locExpr = hasField("SiteUnitNo")
        ? "${SiteAddress} (Unit No: ${SiteUnitNo})"
        : "${SiteAddress}";
    const briefExpr = hasField("BriefDescription") ? "${BriefDescription}" : (hasField("WorkDescription") ? "${WorkDescription}" : "");
    const buildingTypeExpr = hasField("ProposedUse") ? "${ProposedUse}" : "";

    const logoBlock = sealUrl ? `<div style="width:120px;"><img src="${sealUrl}" style="width:95px;height:95px;object-fit:contain;" /></div>` : "";
    const deptHtml = deptLines
        .map((line, i) => `<div style="font-weight:bold;${i === 0 ? "font-size:17px;" : i === 1 ? "font-size:13px;font-style:italic;" : "font-size:11px;font-style:italic;"}">${line}</div>`)
        .join("");

    const midRowsHtml = midControls
        .map((c) => {
            const n = c.name || c.id;
            const lbl = String(c.label || n).replace(/:\s*$/, "").trim();
            return `<tr><td style="width:22%;font-size:11px;padding:4px 0;vertical-align:top;">${lbl}:</td><td style="width:78%;color:#993333;font-weight:bold;font-style:italic;font-size:11px;border-bottom:1px solid #999;padding:4px 6px;">\${${n}}</td></tr>`;
        })
        .join("");

    return (
        `<div style="font-family:Arial,Helvetica,sans-serif;border:1px solid #000;padding:16px 20px;color:#000;font-size:11px;">` +
        `<div style="display:flex;align-items:center;justify-content:center;gap:28px;margin-bottom:12px;">` +
        `${logoBlock}<div style="text-align:center;">${deptHtml}</div></div>` +
        `<table style="width:100%;border-collapse:collapse;margin-bottom:8px;">` +
        `<tr><td style="width:16%;font-weight:bold;">CO #:</td><td style="width:34%;color:#993333;font-weight:bold;font-style:italic;background:#f2f2f2;padding:3px 6px;">\${${coNumName}}</td><td style="width:50%;"></td></tr>` +
        `</table>` +
        `<table style="width:100%;border-collapse:collapse;margin-bottom:8px;">` +
        `<tr><td style="width:14%;font-weight:bold;vertical-align:top;">APPLICANT:</td><td style="width:36%;color:#993333;font-weight:bold;font-style:italic;vertical-align:top;">\${AppName}<br/>\${ApplicantAddress}, \${AppCity} \${AppState} \${AppZip}</td>` +
        `<td style="width:12%;font-weight:bold;vertical-align:top;">OWNER:</td><td style="width:38%;color:#993333;font-weight:bold;font-style:italic;vertical-align:top;">\${OwnerName}<br/>\${OwnerAddress}, \${OwnerCity}, \${OwnerState} \${OwnerZip}</td></tr>` +
        `<tr><td style="font-weight:bold;padding-top:6px;">LOCATION:</td><td style="color:#993333;font-weight:bold;font-style:italic;padding-top:6px;">${locExpr}</td>` +
        `<td style="font-weight:bold;padding-top:6px;">PARCEL ID:</td><td style="color:#993333;font-weight:bold;font-style:italic;padding-top:6px;">\${SiteMBL}</td></tr>` +
        `</table>` +
        `<h2 style="text-align:center;margin:12px 0 8px;font-size:16px;font-weight:bold;">${meta.certTitle || "Certificate of Use and Occupancy"}</h2>` +
        `<p style="margin:6px 0 8px;">${meta.certifyingText || "THIS IS TO CERTIFY that the property described above with an occupancy and/or use has been subject to the work hereinafter described:"}</p>` +
        `<table style="width:100%;border-collapse:collapse;margin-bottom:8px;">` +
        `${midRowsHtml}` +
        `${buildingTypeExpr ? `<tr><td style="width:22%;font-size:11px;padding:4px 0;">Building Type:</td><td style="width:78%;color:#993333;font-weight:bold;font-style:italic;padding:4px 6px;">${buildingTypeExpr}</td></tr>` : ""}` +
        `${briefExpr ? `<tr><td style="width:22%;font-size:11px;padding:4px 0;">Description:</td><td style="width:78%;color:#993333;font-weight:bold;font-style:italic;padding:4px 6px;">${briefExpr}</td></tr>` : ""}` +
        `</table>` +
        `<p style="margin:8px 0 12px;">${meta.complianceText || "Said work has been found to be in substantial compliance with all State Fire Prevention and Building Codes, Submitted Plans, and Specifications on file."}</p>` +
        `<table style="width:100%;border-collapse:collapse;margin-top:16px;">` +
        `<tr><td style="width:14%;font-weight:bold;">Date Issued:</td><td style="width:30%;color:#993333;font-weight:bold;background:#f2f2f2;padding:3px 6px;">\${${dateName}}</td>` +
        `<td style="width:20%;font-weight:bold;text-align:right;padding-right:8px;">${sigCtrl?.label || `${town} Code Enforcement`}</td>` +
        `<td style="width:36%;border-bottom:1px solid #999;text-align:center;"><img src="\${${sigName}_imagePath}" style="max-height:42px;object-fit:contain;" /></td></tr>` +
        `</table></div>`
    );
}

/** Build Certificate of Occupancy (dynamic from DOM when scraped, or Millville fallback). */
function buildIssueCOActivities(issueCOData, town, department, footerName, endActivityName = "End", fallbackPrintMeta = null, formFieldNames = new Set()) {
    const issueCoVisible = [{ Field: "IssueCO", Operator: "IS", Value: "Issue CO" }];

    if (issueCOData && Array.isArray(issueCOData.controls) && issueCOData.controls.length > 0) {
        const dynamicFields = [
            {
                Label: "Issue CO or N/A",
                Name: "IssueCO",
                MatchedTemplateCode: "IssueCO",
                Type: "radio",
                Required: true,
                Options: [{ Label: "Issue CO", Value: "Issue CO" }, { Label: "N/A", Value: "N/A" }],
            },
        ];

        for (const ctrl of issueCOData.controls) {
            const name = ctrl.name || ctrl.id;
            if (!name || name === "IssueCO") continue;
            const rawLbl = String(ctrl.label || name).replace(/\*|:\s*$/g, "").trim() || name;

            if (ctrl.readOnly && /UseAndOccupancy|CONumber/i.test(name)) {
                dynamicFields.push({
                    Label: rawLbl,
                    Name: name,
                    MatchedTemplateCode: name,
                    Type: "calculated",
                    Required: false,
                    AllowEdit: false,
                    ConditionallyVisible: issueCoVisible,
                    OutputFormat: "General",
                    FormulaOutputs: [
                        { Value: '${GENERATED_APPLICATION_NUMBER} & "-CO"', Conditions: issueCoVisible },
                        { Value: "", IsOtherwise: true },
                    ],
                });
            } else if (ctrl.isDatePicker || /IssueDate/i.test(name)) {
                dynamicFields.push({
                    Label: rawLbl,
                    Name: name,
                    MatchedTemplateCode: name,
                    Type: "today",
                    Required: Boolean(ctrl.required),
                    ConditionallyVisible: issueCoVisible,
                });
            } else if (ctrl.tag === "select") {
                dynamicFields.push({
                    Label: rawLbl,
                    Name: name,
                    MatchedTemplateCode: name,
                    Type: "dropdown",
                    Required: Boolean(ctrl.required),
                    CustomListName: "Issue Permit Building",
                    ConditionallyVisible: issueCoVisible,
                    Options: (ctrl.options || []).map((o) => ({ Label: o, Value: o })),
                });
            } else if (ctrl.tag === "textarea") {
                dynamicFields.push({
                    Label: rawLbl,
                    Name: name,
                    MatchedTemplateCode: name,
                    Type: "textarea",
                    Required: Boolean(ctrl.required),
                    ConditionallyVisible: issueCoVisible,
                });
            } else if (ctrl.type === "radio" || ctrl.type === "checkbox") {
                dynamicFields.push({
                    Label: rawLbl,
                    Name: name,
                    MatchedTemplateCode: name,
                    Type: ctrl.type,
                    Required: Boolean(ctrl.required),
                    ConditionallyVisible: issueCoVisible,
                    Options: (ctrl.options || [{ Label: "Yes", Value: "Yes" }]).map((o) => ({ Label: o, Value: o })),
                });
            } else {
                dynamicFields.push({
                    Label: rawLbl,
                    Name: name,
                    MatchedTemplateCode: name,
                    Type: "text",
                    Required: Boolean(ctrl.required),
                    ConditionallyVisible: issueCoVisible,
                });
            }
        }

        const coHtml = buildDynamicCOPrintTemplateHtml(issueCOData, fallbackPrintMeta, town, department, formFieldNames);
        const coTypeCtrl = issueCOData.controls.find((c) => /^CoType$/i.test(c.name || c.id || ""));

        const result = [
            {
                ActivityName: "Issue CO",
                Type: "form",
                RoleName: "Building Staff - No Payment",
                Category: "CO Issue Certificate",
                Description: "Details to issue certificate",
                ResponsibleRole: "Building Staff - No Payment",
                VisibleToApplicant: false,
                Fields: dynamicFields,
                Routes: coTypeCtrl
                    ? [
                        { Name: "Route For Permanent CO", ToActivity: "Certificate of Occupancy", Conditions: [{ Field: "CoType", Operator: "IS", Value: "Permanent" }] },
                        { Name: "Route For Temporary CO", ToActivity: "Temporary CO Issuance", Conditions: [{ Field: "CoType", Operator: "IS", Value: "Temporary" }] },
                        { Name: "Otherwise", ToActivity: endActivityName, IsOtherwise: true, Conditions: [] },
                    ]
                    : [
                        { Name: "Route to Certificate of Occupancy", ToActivity: "Certificate of Occupancy", Conditions: issueCoVisible },
                        { Name: "Otherwise", ToActivity: endActivityName, IsOtherwise: true, Conditions: [] },
                    ],
            },
            {
                ActivityName: "Certificate of Occupancy",
                Type: "printtemplate",
                Category: "CO Issue Certificate",
                RoleName: "Building Staff - No Payment",
                Description: "Generate Certificate of Occupancy Document",
                AutoContinue: true,
                DocumentNameFormula: [{ Value: issueCOData.certTitle || "Certificate of Occupancy", IsOtherwise: true }],
                MigrationHTMLTemplate: coHtml,
                Fields: [],
                Routes: [{ Name: "Complete", ToActivity: "Issue Certificate Email", Conditions: [] }],
            },
            {
                ActivityName: "Issue Certificate Email",
                Type: "email",
                Subject: "CO Issue Certificate",
                Body: "<p>Dear ${AppName},</p><p>Your Certificate of Occupancy has been successfully generated and attached to this email.</p>",
                EmailFooterName: footerName,
                SendEmailToApplicant: true,
                Attachments: [{ PrintTemplateActivityName: "Certificate of Occupancy", Type: "printtemplate" }],
                Routes: [{ Name: "Process End For CO", ToActivity: endActivityName, Conditions: [] }],
                To: [],
                CC: [],
                BCC: [],
                RoleRecipients: [],
            },
        ];

        if (coTypeCtrl) {
            result.push(
                {
                    ActivityName: "Temporary CO Issuance",
                    Type: "printtemplate",
                    Category: "CO Issue Certificate",
                    RoleName: "Building Staff - No Payment",
                    Description: "Generate Temporary CO Document",
                    AutoContinue: true,
                    DocumentNameFormula: [{ Value: "Temporary CO Issuance", IsOtherwise: true }],
                    MigrationHTMLTemplate: coHtml,
                    Fields: [],
                    Routes: [{ Name: "Complete", ToActivity: "Temporary CO Issued Email", Conditions: [] }],
                },
                {
                    ActivityName: "Temporary CO Issued Email",
                    Type: "email",
                    Subject: "Temporary CO Issued",
                    Body: "<p>Your temporary CO has been issued.</p>",
                    EmailFooterName: footerName,
                    SendEmailToApplicant: true,
                    Attachments: [{ PrintTemplateActivityName: "Temporary CO Issuance", Type: "printtemplate" }],
                    Routes: [{ Name: "Back to Issue CO", ToActivity: "Issue CO", Conditions: [] }],
                    To: [],
                    CC: [],
                    BCC: [],
                    RoleRecipients: [],
                }
            );
        }

        result.push({
            ActivityName: endActivityName,
            Type: "End",
            Description: "End of workflow",
            AutoSubmit: true,
            Fields: [],
            Reason: "Completed",
            Routes: [],
        });

        return result;
    }

    const occupantRows = [
        {
            Cells: [
                { StaticText: "Story", ColSpan: 1, RowSpan: 1 },
                { StaticText: "Capacity", ColSpan: 1, RowSpan: 1 },
                { StaticText: "Story", ColSpan: 1, RowSpan: 1 },
                { StaticText: "Capacity", ColSpan: 1, RowSpan: 1 },
            ],
        },
    ];
    for (let i = 1; i <= 5; i += 2) {
        const rightIdx = i === 5 ? null : i + 1;
        if (i === 1) {
            occupantRows.push({
                Cells: [
                    { Entity: { Name: "story1", Label: "Story", Type: "text", Required: false, MatchedTemplateCode: "story1" }, ColSpan: 1, RowSpan: 1 },
                    { Entity: { Name: "Capacity1", Label: "Capacity", Type: "text", Required: false, MatchedTemplateCode: "Capacity1" }, ColSpan: 1, RowSpan: 1 },
                    { Entity: { Name: "story", Label: "Story", Type: "text", Required: false, MatchedTemplateCode: "story" }, ColSpan: 1, RowSpan: 1 },
                    { Entity: { Name: "Capacity", Label: "Capacity", Type: "text", Required: false, MatchedTemplateCode: "Capacity" }, ColSpan: 1, RowSpan: 1 },
                ],
            });
            continue;
        }
        if (rightIdx && i === 3) {
            occupantRows.push({
                Cells: [
                    { Entity: { Name: "story2", Label: "Story", Type: "text", Required: false, MatchedTemplateCode: "story2" }, ColSpan: 1, RowSpan: 1 },
                    { Entity: { Name: "Capacity2", Label: "Capacity", Type: "text", Required: false, MatchedTemplateCode: "Capacity2" }, ColSpan: 1, RowSpan: 1 },
                    { Entity: { Name: "story3", Label: "Story", Type: "text", Required: false, MatchedTemplateCode: "story3" }, ColSpan: 1, RowSpan: 1 },
                    { Entity: { Name: "Capacity3", Label: "Capacity", Type: "text", Required: false, MatchedTemplateCode: "Capacity3" }, ColSpan: 1, RowSpan: 1 },
                ],
            });
            occupantRows.push({
                Cells: [
                    { Entity: { Name: "story4", Label: "Story", Type: "text", Required: false, MatchedTemplateCode: "story4" }, ColSpan: 1, RowSpan: 1 },
                    { Entity: { Name: "Capacity4", Label: "Capacity", Type: "text", Required: false, MatchedTemplateCode: "Capacity4" }, ColSpan: 1, RowSpan: 1 },
                    { Entity: { Name: "story5", Label: "Story", Type: "text", Required: false, MatchedTemplateCode: "story5" }, ColSpan: 1, RowSpan: 1 },
                    { Entity: { Name: "Capacity5", Label: "Capacity", Type: "text", Required: false, MatchedTemplateCode: "Capacity5" }, ColSpan: 1, RowSpan: 1 },
                ],
            });
            break;
        }
    }

    const fbSealUrl = fallbackPrintMeta?.sealUrl || fallbackPrintMeta?.logoUrl || "";
    const fbDeptLines = Array.isArray(fallbackPrintMeta?.departmentLines) && fallbackPrintMeta.departmentLines.length
        ? fallbackPrintMeta.departmentLines
        : [`Town of ${town}`, `${department} Department`];
    const fbLogoBlock = fbSealUrl ? `<div style='width:95px;'><img src='${escapeHtml(fbSealUrl)}' style='width:75px;height:75px;object-fit:contain;display:block;margin:0 auto;'/></div>` : "";
    const fbDeptHtml = fbDeptLines.map((l, i) => `<div style='font-weight:bold;color:#444;${i === 0 ? "font-size:13px;" : "font-size:9.5px;"}'>${escapeHtml(l)}</div>`).join("");
    const coHtml =
        `<html><head><style>*{box-sizing:border-box;}@page{size:A4 portrait;margin:5mm;}body{margin:0;padding:8px;font-family:Arial,Helvetica,sans-serif;font-size:10px;color:#000;}.main-wrapper{border:1px solid #000;padding:12px;}.header{display:flex;align-items:center;justify-content:center;gap:14px;margin-bottom:10px;text-align:center;}.title{text-align:center;font-size:16px;font-weight:bold;margin:8px 0;}.grid{width:100%;border-collapse:collapse;margin:6px 0;}.grid td,.occ td,.occ th{padding:4px 6px;vertical-align:top;}.occ{width:100%;border-collapse:collapse;margin:6px 0;}.occ th,.occ td{border:1px solid #777;}.occ th{background:#f2f2f2;}.val{color:#993333;font-style:italic;font-weight:bold;}.sig{margin-top:14px;display:flex;justify-content:space-between;align-items:flex-end;}</style></head>` +
        `<body><div class='main-wrapper'><div class='header'>${fbLogoBlock}<div>${fbDeptHtml}</div></div><div class='title'>Certificate of Use and Occupancy</div>` +
        `<table class='grid'><tr><td><b>Certificate No.:</b> <span class='val'>\${CONumber}</span></td><td><b>Permit No.:</b> <span class='val'>\${GENERATED_APPLICATION_NUMBER}</span></td><td><b>Business:</b> <span class='val'>\${BusinessName}</span></td></tr>` +
        `<tr><td colspan='2'><b>Address:</b> <span class='val'>\${SiteAddress}</span></td><td><b>Parcel #:</b> <span class='val'>\${SiteMBL}</span></td></tr>` +
        `<tr><td><b>Use Group:</b> <span class='val'>\${groupClassification}</span></td><td><b>Const. Type:</b> <span class='val'>\${constType}</span></td><td><b>Expiry Date:</b> <span class='val'>\${expiryDate}</span></td></tr></table>` +
        `<table class='occ'><tr><th>Story</th><th>Capacity</th><th>Story</th><th>Capacity</th></tr><tr><td class='val'>\${story}</td><td class='val'>\${Capacity}</td><td class='val'>\${story1}</td><td class='val'>\${Capacity1}</td></tr><tr><td class='val'>\${story2}</td><td class='val'>\${Capacity2}</td><td class='val'>\${story3}</td><td class='val'>\${Capacity3}</td></tr><tr><td class='val'>\${story4}</td><td class='val'>\${Capacity4}</td><td class='val'>\${story5}</td><td class='val'>\${Capacity5}</td></tr></table>` +
        `<p><b>Automatic Sprinkler System:</b> <span class='val'>\${AutomaticSprinklerSystem}</span> | <b>NFPA:</b> <span class='val'>\${NFPA}</span></p>` +
        `<p><b>Conditions:</b> <span class='val'>\${ConditionalStatements}</span></p>` +
        `<div class='sig'><div><b>Date Issued:</b> <span class='val'>\${IssueCoDate}</span></div><div style='text-align:center;'><div>\${COIssuer_imagePath}</div><div class='val'>\${COIssuer}</div></div></div></div></body></html>`;

    return [
        {
            ActivityName: "Issue CO",
            Type: "form",
            RoleName: "Building Staff - No Payment",
            Category: "CO Issue Certificate",
            Description: "Details to issue certificate",
            ResponsibleRole: "Building Staff - No Payment",
            VisibleToApplicant: false,
            Fields: [
                { Label: "Issue CO Date", Name: "IssueCoDate", MatchedTemplateCode: "IssueCoDate", Type: "today", Required: false },
                {
                    Label: "Issue CO or N/A",
                    Name: "IssueCO",
                    MatchedTemplateCode: "IssueCO",
                    Type: "radio",
                    Required: true,
                    Options: [{ Label: "Issue CO", Value: "Issue CO" }, { Label: "N/A", Value: "N/A" }],
                },
                {
                    Label: "Who is issuing the CO",
                    Name: "COIssuer",
                    MatchedTemplateCode: "COIssuer",
                    Type: "dropdown",
                    Required: true,
                    CustomListName: "Issue Permit Building",
                    ConditionallyVisible: issueCoVisible,
                    Options: [{ Label: "Building Inspector", Value: "Building Inspector" }],
                },
                { Label: "Business Name", Name: "BusinessName", MatchedTemplateCode: "BusinessName", Type: "text", Required: false },
                {
                    Label: "What type of CO",
                    Name: "CoType",
                    MatchedTemplateCode: "CoType",
                    Type: "radio",
                    Required: true,
                    ConditionallyVisible: issueCoVisible,
                    Options: [{ Label: "Temporary", Value: "Temporary" }, { Label: "Permanent", Value: "Permanent" }],
                },
                {
                    Name: "DesignOccupantLoad",
                    Label: "Design Occupant load",
                    HelpText: "Design Occupant load per floor/space",
                    Type: "table",
                    Required: false,
                    TableLayout: { Rows: occupantRows },
                },
                { Label: "Use Group", Name: "groupClassification", MatchedTemplateCode: "groupClassification", Type: "text", Required: false },
                { Label: "Construction Type", Name: "constType", MatchedTemplateCode: "constType", Type: "text", Required: false },
                {
                    Label: "Use & Occupancy Cert #",
                    HelpText: "Certificate of Use and Occupancy #",
                    Name: "CONumber",
                    MatchedTemplateCode: "CONumber",
                    Type: "calculated",
                    Required: false,
                    AllowEdit: false,
                    VisibleToUser: false,
                    OutputFormat: "General",
                    FormulaOutputs: [
                        { Value: '${GENERATED_APPLICATION_NUMBER} & "-PCO"', Conditions: [{ Field: "CoType", Operator: "IS", Value: "Permanent" }] },
                        { Value: '${GENERATED_APPLICATION_NUMBER} & "-TCO"', Conditions: [{ Field: "CoType", Operator: "IS", Value: "Temporary" }] },
                        { Value: "", IsOtherwise: true },
                    ],
                },
                {
                    Label: "Automatic Sprinkler Sys",
                    Name: "AutomaticSprinklerSystem",
                    MatchedTemplateCode: "AutomaticSprinklerSystem",
                    Type: "checkbox",
                    Required: false,
                    Options: [
                        { Label: "Was Provided", Value: "Was Provided" },
                        { Label: "Was not Provided", Value: "Was not Provided" },
                        { Label: "Was required", Value: "Was required" },
                        { Label: "Was not required", Value: "Was not required" },
                    ],
                },
                {
                    Label: "NFPA Sprinkler Compliance",
                    Name: "NFPA",
                    MatchedTemplateCode: "NFPA",
                    Type: "checkbox",
                    Required: false,
                    Options: [{ Label: "13", Value: "13" }, { Label: "13R", Value: "13R" }, { Label: "13D", Value: "13D" }],
                },
                { Label: "Conditional Statements", Name: "ConditionalStatements", MatchedTemplateCode: "ConditionalStatements", Type: "textarea", Required: false },
                {
                    Label: "Expiry Date",
                    Name: "expiryDate",
                    MatchedTemplateCode: "expiryDate",
                    Type: "date",
                    Required: false,
                    ConditionallyVisible: [{ Field: "CoType", Operator: "IS", Value: "Temporary" }],
                },
            ],
            Routes: [
                { Name: "Route For Permanent CO", ToActivity: "Certificate of Occupancy", Conditions: [{ Field: "CoType", Operator: "IS", Value: "Permanent" }] },
                { Name: "Route For Temporary CO", ToActivity: "Temporary CO Issuance", Conditions: [{ Field: "CoType", Operator: "IS", Value: "Temporary" }] },
                { Name: "Otherwise", ToActivity: endActivityName, IsOtherwise: true, Conditions: [] },
            ],
        },
        {
            ActivityName: "Certificate of Occupancy",
            Type: "printtemplate",
            Category: "CO Issue Certificate",
            RoleName: "Building Staff - No Payment",
            Description: "Generate Certificate of Occupancy Document",
            AutoContinue: true,
            DocumentNameFormula: [{ Value: "Certificate of Occupancy", IsOtherwise: true }],
            MigrationHTMLTemplate: coHtml,
            Fields: [],
            Routes: [{ Name: "Complete", ToActivity: "Issue Certificate Email", Conditions: [] }],
        },
        {
            ActivityName: "Temporary CO Issuance",
            Type: "printtemplate",
            Category: "CO Issue Certificate",
            RoleName: "Building Staff - No Payment",
            Description: "Generate Temporary CO Document",
            AutoContinue: true,
            DocumentNameFormula: [{ Value: "Temporary CO Issuance", IsOtherwise: true }],
            MigrationHTMLTemplate: coHtml,
            Fields: [],
            Routes: [{ Name: "Complete", ToActivity: "Temporary CO Issued Email", Conditions: [] }],
        },
        {
            ActivityName: "Temporary CO Issued Email",
            Type: "email",
            Subject: "Temporary CO Issued",
            Body: "<p>Your temporary CO has been issued.</p>",
            EmailFooterName: footerName,
            SendEmailToApplicant: true,
            Attachments: [{ PrintTemplateActivityName: "Temporary CO Issuance", Type: "printtemplate" }],
            Routes: [{ Name: "Back to Issue CO", ToActivity: "Issue CO", Conditions: [] }],
            To: [],
            CC: [],
            BCC: [],
            RoleRecipients: [],
        },
        {
            ActivityName: "Issue Certificate Email",
            Type: "email",
            Subject: "CO Issue Certificate",
            Body: "<p>Dear ${AppName},</p><p>Your Certificate of Occupancy has been successfully generated and attached to this email.</p>",
            EmailFooterName: footerName,
            SendEmailToApplicant: true,
            Attachments: [{ PrintTemplateActivityName: "Certificate of Occupancy", Type: "printtemplate" }],
            Routes: [{ Name: "Process End For CO", ToActivity: endActivityName, Conditions: [] }],
            To: [],
            CC: [],
            BCC: [],
            RoleRecipients: [],
        },
        {
            ActivityName: endActivityName,
            Type: "End",
            Description: "End of workflow",
            AutoSubmit: true,
            Fields: [],
            Reason: "Completed",
            Routes: [],
        },
    ];
}

/** Combine scraped back-office blocks in parallel reference topology (Declaration -> tracks -> Issue Permit -> Inspections -> Complete/CO). */
function buildBackOfficePlan(backOffice, opts = {}) {
    const permitLabel = opts.permitLabel || "Permit";
    const department = opts.department || "Building";
    const town = opts.town || "Pembroke";
    const footerName = `${town} ${department} Footer`;
    const isFullBuildingPermit =
        opts.includeBuildingLifecycle !== undefined
            ? Boolean(opts.includeBuildingLifecycle)
            : (/\bbuilding\b/i.test(permitLabel) && !/\b(sign|plumb|elect|mech|gas|septic|trench|solar|sheet metal|demolition)\b/i.test(permitLabel));

    const hasSignOff = Array.isArray(backOffice.signOffDepts) && backOffice.signOffDepts.length > 0;
    const hasChecklist = Array.isArray(backOffice.checklistItems) && backOffice.checklistItems.length > 0;
    const hasFee = Array.isArray(backOffice.feeItems) && backOffice.feeItems.length > 0;
    const hasIssue = Boolean(backOffice.issuePermit);
    const hasInsp = Array.isArray(backOffice.inspections) && backOffice.inspections.length > 0;
    const hasCO = Boolean(
        opts.includeCO ?? (backOffice.issueCO || (isFullBuildingPermit && hasIssue && !backOffice.sourceApplicationUrl))
    );
    const useAmendment = Boolean(
        (opts.includeAmendment ?? backOffice.hasAmendment) && hasIssue
    );

    if (!hasSignOff && !hasChecklist && !hasFee && !hasIssue && !hasInsp) {
        return { activities: [], entryActivities: [], categories: null, numberPrefix: null, terminalActivityName: null };
    }

    const useIssueCO = Boolean(hasCO || (isFullBuildingPermit && backOffice.hasCOStatus));
    const terminalName = useIssueCO ? "End" : (opts.completeActivityName || "Application Approved");
    const postInspTarget = useIssueCO ? "Issue CO" : terminalName;
    const inspStart = hasInsp ? "Select Required Inspections" : postInspTarget;
    const convergeTarget = hasIssue ? "Issue Permit" : inspStart;

    const activities = [];
    const entryActivities = [];
    let deniedAdded = false;

    if (hasSignOff) {
        entryActivities.push("Sign-off List");
        activities.push(...buildSignOffActivities(backOffice.signOffDepts, footerName, convergeTarget, true));
        deniedAdded = true;
    }
    if (hasChecklist) {
        entryActivities.push("Checklist Items");
        activities.push(...buildChecklistActivities(backOffice.checklistItems, permitLabel, footerName, convergeTarget));
    }
    if (hasFee) {
        entryActivities.push("Set Fee");
        activities.push(...buildFeeActivities(backOffice.feeItems, department, footerName, convergeTarget));
    }
    if (hasIssue) {
        entryActivities.push("Assign Inspector(Optional)");
        const issueActs = buildIssuePermitActivities(
            backOffice.issuePermit,
            permitLabel,
            town,
            department,
            footerName,
            inspStart,
            !deniedAdded,
            opts.formFieldNames,
            { includeAmendment: useAmendment, townMeta: backOffice.townMeta || null }
        );
        activities.push(...issueActs);
        if (useAmendment) {
            const printHtml = issueActs.find((a) => a.Type === "printtemplate")?.MigrationHTMLTemplate || "";
            activities.push(
                ...buildAmendmentActivities(backOffice.signOffDepts, permitLabel, department, footerName, printHtml, terminalName)
            );
        }
    }
    if (hasInsp) {
        if (!hasSignOff && !hasChecklist && !hasFee && !hasIssue) {
            entryActivities.push("Select Required Inspections");
        }
        activities.push(...buildInspectionActivities(backOffice.inspections, permitLabel, postInspTarget));
    }
    if (useIssueCO) {
        activities.push(
            ...buildIssueCOActivities(
                backOffice.issueCO || null,
                town,
                department,
                footerName,
                terminalName,
                backOffice.townMeta || backOffice.issuePermit?.printTemplateMeta || null,
                opts.formFieldNames
            )
        );
    }

    const categoryOrder = [];
    if (hasSignOff) categoryOrder.push("Sign-off");
    if (hasChecklist) categoryOrder.push("Checklist");
    if (hasFee) categoryOrder.push("Pay Fee");
    if (hasIssue) categoryOrder.push("Issue Permit");
    if (useAmendment) categoryOrder.push("Amendment");
    if (hasInsp || hasIssue) categoryOrder.push("Inspections");
    if (useIssueCO) categoryOrder.push("CO Issue Certificate");
    if (useAmendment) categoryOrder.push("Review and Approval");

    const categories = categoryOrder.map((name, i) => ({ Name: name, Ordinal: i + 1 }));
    const rawPrefix = inferTradePrefix(permitLabel, backOffice.issuePermit?.permitPrefix).replace(/-+$/, "");

    return {
        activities,
        entryActivities,
        categories: categories.length > 0 ? categories : null,
        numberPrefix: rawPrefix || null,
        terminalActivityName: terminalName,
    };
}

function buildBackOfficeWorkflowActivities(backOffice, opts = {}) {
    return buildBackOfficePlan(backOffice, opts).activities;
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
            .catch(() => { });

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

                const abbrMap = {
                    commercial: ["comm", "com"],
                    residential: ["resi", "res"],
                    electrical: ["elect", "elec"],
                    plumbing: ["plumb", "plm"],
                    mechanical: ["mech"],
                    demolition: ["demo"],
                    trench: ["trench"],
                    septic: ["septic"],
                    solar: ["solar"],
                    sign: ["sign"],
                    gas: ["gas"],
                };
                const tokenize = (s) =>
                    String(s || "")
                        .toLowerCase()
                        .replace(/\b(permit|application|for|to|perform)\b/gi, " ")
                        .split(/[^a-z0-9]+/)
                        .filter(Boolean);
                const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

                const rawHints = [permitHint, headingHint].filter(Boolean);
                let bestOpt = null;
                let bestScore = 0;

                for (const h of rawHints) {
                    const hNorm = norm(String(h).replace(/\b(permit|application|for|to|perform)\b/gi, ""));
                    const hWords = tokenize(h);
                    if (!hNorm && hWords.length === 0) continue;

                    for (const o of opts) {
                        const tRaw = o.textContent || "";
                        const tNorm = norm(tRaw);
                        const tWords = tokenize(tRaw);
                        if (!tNorm) continue;

                        let score = 0;
                        if (hNorm && tNorm === hNorm) {
                            score = 1000;
                        } else if (hNorm && tNorm.length >= 3 && (tNorm.includes(hNorm) || hNorm.includes(tNorm))) {
                            score = 300 + Math.min(tNorm.length, hNorm.length);
                        } else {
                            for (const hw of hWords) {
                                if (hw.length < 3) continue;
                                const aliases = abbrMap[hw] || [];
                                for (const tw of tWords) {
                                    if (tw === hw) score += 200;
                                    else if (aliases.includes(tw)) score += 180;
                                    else if (tw.length >= 3 && (hw.startsWith(tw) || tw.startsWith(hw))) score += 120 + Math.min(hw.length, tw.length);
                                }
                            }
                        }

                        if (score > bestScore) {
                            bestScore = score;
                            bestOpt = o;
                        }
                    }
                }
                return bestScore > 0 ? bestOpt.value : null;
            },
            { targetPermitId: permitId, permitHint: options.permitName, headingHint: rawForm.heading }
        );

        if (!targetOptionValue) {
            console.log("[BackOffice] Could not match permit in #application_type for", { permitId, permitName: options.permitName });
            return null;
        }

        const waitForDataTableReload = async () => {
            await detailPage.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => { });
            await detailPage
                .locator(".dataTables_processing")
                .first()
                .waitFor({ state: "hidden", timeout: 8000 })
                .catch(() => { });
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
            .catch(() => { });

        const statusTexts = await statusSelect
            .evaluate((sel) => Array.from(sel?.options || []).map((o) => (o.textContent || "").trim()).filter(Boolean))
            .catch(() => []);
        const hasAmendmentInStatuses = statusTexts.some((t) => /\bamendment\b/i.test(t));
        const hasCOInStatuses = statusTexts.some((t) => /\bco\s+issued\b|\bcertificate\s+issued\b/i.test(t));

        const eyeRowSelector = "#BuildingHome tbody tr a.app_data.view_app, table.dataTable tbody tr a.app_data.view_app, tbody tr a.view_app";

        // Filter by user-selected Appl. Status (defaults to "Permit Issued"); if 0 rows found, reset status filter to All ("") and pick other records.
        const requestedStatus = String(options.appStatus || "").trim();
        const skipStatusFilter = /^(all|any|select|--select--|__all__)$/i.test(requestedStatus);
        let matchedStatusOpt = null;
        if (!skipStatusFilter) {
            const targetStatusName = requestedStatus || "Permit Issued";
            matchedStatusOpt = await statusSelect
                .evaluate((sel, target) => {
                    const opts = Array.from(sel?.options || []).filter((o) => (o.value || "").trim() !== "");
                    const norm = (s) => String(s || "").replace(/\s+/g, " ").trim().toLowerCase();
                    const want = norm(target);
                    const exact = opts.find((o) => norm(o.textContent) === want || norm(o.value) === want);
                    if (exact) return exact.value;
                    const partial = opts.find((o) => norm(o.textContent).includes(want) || norm(o.value).includes(want));
                    return partial?.value || null;
                }, targetStatusName)
                .catch(() => null);

            if (matchedStatusOpt) {
                await statusSelect.selectOption(matchedStatusOpt);
                await waitForDataTableReload();
                const statusRowCount = await detailPage.locator(eyeRowSelector).count();
                if (statusRowCount === 0) {
                    console.log(`[BackOffice] 0 rows for status "${targetStatusName}", resetting to All`);
                    await statusSelect.selectOption("");
                    await waitForDataTableReload();
                }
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
        await detailPage.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => { });

        const dismissAnyOpenModal = async () => {
            const closeBtn = detailPage.locator('.modal.in button#Closemodal, .modal.in button.Closemodal, .modal.in button[data-dismiss="modal"], .modal.in .close, .modal.in button:has-text("OK"), .modal.in button:has-text("Close")').first();
            if (await closeBtn.isVisible().catch(() => false)) {
                await closeBtn.click({ force: true }).catch(() => { });
                await detailPage.waitForTimeout(300);
            }
            await detailPage.evaluate(() => {
                document.querySelectorAll(".modal.in").forEach((m) => {
                    try {
                        if (window.jQuery) window.jQuery(m).modal("hide");
                    } catch { }
                    m.classList.remove("in");
                    m.style.display = "none";
                });
                document.querySelectorAll(".modal-backdrop").forEach((b) => b.remove());
                document.body.classList.remove("modal-open");
            }).catch(() => { });
        };

        // 1. Scrape Sign-off Departments
        let signOffDepts = [];
        const signOffHeader = detailPage.locator("#Sign-Off-title");
        if ((await signOffHeader.count()) > 0) {
            await signOffHeader.click().catch(() => { });
            await detailPage.locator('#assignsignoffpanel input[name^="SignOffDept"]').first().waitFor({ state: "attached", timeout: 6000 }).catch(() => { });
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

        // 1b. Scrape Checklist Items (#Checklist-title)
        let checklistItems = [];
        const checklistHeader = detailPage.locator("#Checklist-title");
        if ((await checklistHeader.count()) > 0) {
            await checklistHeader.click().catch(() => { });
            await detailPage.locator('#Checklist input[name^="Required"], #Checklist input[type="checkbox"]').first().waitFor({ state: "attached", timeout: 5000 }).catch(() => { });
            await detailPage.waitForTimeout(350);
            checklistItems = await detailPage.evaluate(() => {
                const boxes = Array.from(document.querySelectorAll('#Checklist input[name^="Required"], #Checklist .md-checkbox input[type="checkbox"]'));
                const labels = boxes
                    .map((cb) => {
                        const lbl = cb.id ? document.querySelector(`label[for="${CSS.escape(cb.id)}"]`) : cb.closest("label, .md-checkbox");
                        return (lbl?.textContent || "")
                            .replace(/\s*click here to download\s*/gi, " ")
                            .replace(/\s+/g, " ")
                            .trim();
                    })
                    .filter((t) => t && !/^add checklist$/i.test(t));
                return Array.from(new Set(labels));
            });
            await dismissAnyOpenModal();
        }

        // 2. Scrape Fee Calculator Items (first table.feetable only; skip Submit/Reset button rows and duplicates)
        let feeItems = [];
        const payFeeHeader = detailPage.locator("#Pay-Fee-title");
        if ((await payFeeHeader.count()) > 0) {
            await payFeeHeader.click().catch(() => { });
            await detailPage.locator("#PayFeeaccordion").waitFor({ state: "attached", timeout: 8000 }).catch(() => { });
            await detailPage.waitForTimeout(400);
            const calcCollapse = detailPage.locator("#Calculatorcollapse");
            const isCalcOpen = await calcCollapse.evaluate((el) => el.classList.contains("in")).catch(() => false);
            if (!isCalcOpen) {
                const calcTrigger = detailPage
                    .locator('#PayFeeaccordion [href="#Calculatorcollapse"], #PayFeeaccordion [data-target="#Calculatorcollapse"], #Pay-Fee .panel-heading:has-text("Fee Calculator")')
                    .first();
                await calcTrigger.click().catch(() => { });
                await detailPage.locator("#Calculatorcollapse.in").waitFor({ state: "visible", timeout: 5000 }).catch(() => { });
            }
            await detailPage.locator("#calcfeepanel table.feetable tbody tr").first().waitFor({ state: "attached", timeout: 7000 }).catch(() => { });
            await detailPage.waitForTimeout(400);
            feeItems = await detailPage.evaluate(() => {
                const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
                const firstTable = document.querySelector("#calcfeepanel table.feetable");
                const trs = firstTable ? Array.from(firstTable.querySelectorAll("tbody tr")) : [];
                const items = [];
                const seenTitles = new Set();
                let groupHeader = "";
                for (const tr of trs) {
                    if (tr.querySelector("button, input[type='submit'], input[type='reset']")) continue;
                    const tds = Array.from(tr.children).filter((c) => c.matches("td, th"));
                    if (tds.length === 0) continue;
                    const input = tr.querySelector("input.checkclasscalc, input.textclasscalc, input[type='checkbox'], input[type='number'], input[type='text']:not([readonly])");
                    if (!input) {
                        const txt = clean(tr.textContent);
                        if (txt && !/^(total amount|submit|reset)/i.test(txt) && tds.some((td) => td.hasAttribute("colspan"))) {
                            groupHeader = txt;
                        }
                        continue;
                    }
                    const title = clean(tds[0]?.textContent);
                    if (!title || /^total amount$/i.test(title)) continue;
                    const dedupTitle = `${groupHeader}::${title}`.toLowerCase();
                    if (seenTitles.has(dedupTitle)) continue;
                    seenTitles.add(dedupTitle);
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
            await inspHeader.click().catch(() => { });
            await detailPage.locator("#frmInspection select#InspectionType").first().waitFor({ state: "attached", timeout: 7000 }).catch(() => { });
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

        // 4. Scrape Certificate Of Occupancy BEFORE Issue-Permit (so #lidivIssuePermit cannot block CO tab)
        let issueCO = null;
        const coLink = detailPage.locator("#Certificate-Of-Occupancy-title a.COCerttype").first();
        const coTrigger = (await coLink.count()) > 0 ? coLink : detailPage.locator("#Certificate-Of-Occupancy-title").first();
        if ((await coTrigger.count()) > 0) {
            await coTrigger.click({ force: true }).catch(() => { });
            await detailPage.locator("#lidivCertificateOfOccupancy #PrintForm").first().waitFor({ state: "attached", timeout: 8000 }).catch(() => { });
            await detailPage
                .waitForFunction(
                    () => {
                        const root = document.querySelector("#lidivCertificateOfOccupancy #PrintForm");
                        if (!root) return false;
                        const sels = Array.from(root.querySelectorAll("select"));
                        return sels.length === 0 || sels.some((s) => s.options.length > 1);
                    },
                    { timeout: 4000 }
                )
                .catch(() => { });
            await detailPage.waitForTimeout(300);
            issueCO = await detailPage.evaluate(() => {
                const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
                const isPlaceholder = (t) => !t || /^(?:-*select|select\s+(?:option|inspector))/i.test(t);
                const root = document.querySelector("#lidivCertificateOfOccupancy #PrintForm");
                if (!root) return null;

                const sealEl = root.querySelector("img");
                const rawSrc = sealEl?.getAttribute("src") || "";
                const sealUrl = rawSrc && sealEl?.src && /^https?:/i.test(sealEl.src) ? sealEl.src : "";
                const departmentLines = Array.from(root.querySelectorAll(".portlet-title h2, .portlet-title h3, .portlet-title h4, .portlet-title h5"))
                    .map((h) => clean(h.textContent))
                    .filter(Boolean);
                const certHeadingEl = root.querySelector("form u, form h2, form h3, .portlet-body h2, .portlet-body h3");
                const bodyText = clean(root.querySelector("#CertficateOfOccupancytrans, form")?.innerText);
                const titleMatch = bodyText.match(/Certificate of [A-Za-z &()]+/);

                const controls = [];
                const seenNames = new Set();
                for (const el of Array.from(root.querySelectorAll("input:not([type='hidden']), select, textarea"))) {
                    if (el.closest(".display-none, [style*='display: none'], [style*='display:none']")) continue;
                    const name = el.name || el.id || "";
                    if (!name || seenNames.has(name)) continue;
                    seenNames.add(name);

                    const elType = el.tagName === "INPUT" ? (el.type || "text").toLowerCase() : el.tagName.toLowerCase();
                    const row = el.closest(".form-group, tr, .row");
                    const explicitLbl = el.id ? root.querySelector(`label[for="${CSS.escape(el.id)}"]`) : null;
                    const colLbl =
                        el.closest("[class*='col-']")?.previousElementSibling?.querySelector("label, .control-label") ||
                        el.closest("[class*='col-']")?.previousElementSibling ||
                        row?.querySelector("label");
                    const label = clean((explicitLbl || colLbl)?.textContent || name).replace(/\*|:\s*$/g, "").trim();

                    let options;
                    if (el.tagName === "SELECT") {
                        options = Array.from(el.options).map((o) => clean(o.textContent)).filter((t) => !isPlaceholder(t));
                    } else if (elType === "radio" || elType === "checkbox") {
                        const groupEls = Array.from(root.querySelectorAll(`input[name="${CSS.escape(name)}"]`));
                        options = groupEls.map((g) => {
                            const gl = g.id ? root.querySelector(`label[for="${CSS.escape(g.id)}"]`) : null;
                            return clean(gl?.textContent || g.value || "Yes") || "Yes";
                        });
                    }

                    controls.push({
                        name,
                        id: el.id || name,
                        tag: el.tagName.toLowerCase(),
                        type: elType,
                        label: label || name,
                        required: Boolean(el.required || el.classList.contains("required") || row?.querySelector("span.required")),
                        readOnly: Boolean(el.readOnly),
                        isDatePicker: el.classList.contains("date-picker") || undefined,
                        options,
                    });
                }

                return {
                    sealUrl,
                    departmentLines,
                    certTitle: clean(certHeadingEl?.textContent) || (titleMatch ? titleMatch[0].trim() : "Certificate of Occupancy"),
                    certifyingText: bodyText.match(/THIS IS TO CERTIFY[^:]+:/i)?.[0] || "",
                    complianceText: bodyText.match(/Said work has been found[^.\n]+/i)?.[0] || "",
                    controls,
                };
            });
            await dismissAnyOpenModal();
        }

        // 5. Scrape Issue Permit / Print Permit HTML & Inspectors (try additional rows if row 0 is locked)
        const extractIssuePermitFromRow = async () => {
            await detailPage
                .locator('#lidivIssuePermit #PrintForm, #issuepermit #PrintForm, #Issue-Permit-title, [id*="Print-Permit" i][id*="title" i]')
                .first()
                .waitFor({ state: "attached", timeout: 5000 })
                .catch(() => { });
            let hasAlreadyPrint = (await detailPage.locator("#lidivIssuePermit #PrintForm, #issuepermit #PrintForm").count()) > 0;
            const issueHeader = detailPage.locator('#Issue-Permit-title, [id*="Print-Permit" i][id*="title" i]').first();
            const hasHeader = (await issueHeader.count()) > 0;
            if (!hasAlreadyPrint && !hasHeader) return null;
            if (!hasAlreadyPrint && hasHeader) {
                await issueHeader.click({ force: true }).catch(() => { });
                await detailPage
                    .locator('#lidivIssuePermit #PrintForm, #issuepermit #PrintForm, #LockIssuePermit.in, #LockIssuePermit[style*="block"]')
                    .first()
                    .waitFor({ state: "attached", timeout: 6000 })
                    .catch(() => { });
                await detailPage.waitForTimeout(400);
            }
            const issueExtracted = await detailPage.evaluate(() => {
                const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
                const isPlaceholder = (t) => !t || /^(?:-*select|select\s+(?:inspection|inspector|result|option))/i.test(t);
                const printRoot = document.querySelector("#lidivIssuePermit #PrintForm, #issuepermit #PrintForm");
                let printHtml = "";
                let printTemplateMeta = null;
                if (printRoot) {
                    const clone = printRoot.cloneNode(true);
                    clone.querySelectorAll("script, button, .print-button-container, #watermark").forEach((n) => n.remove());
                    printHtml = clone.innerHTML.trim();

                    const formEl = printRoot.querySelector("form");
                    const formId = clean(formEl?.id);
                    let layoutKind = "standard_issue";
                    if (formId === "ResidentialIssuePermit" || (printRoot.querySelector("#InspectionRecord") && printRoot.querySelector("#cert-header"))) {
                        layoutKind = "millville_residential";
                    } else if (formId === "BuildingIssuePermit" || (printRoot.querySelector("#LeftSectionDiv") && printRoot.querySelector("#RightSectionDiv"))) {
                        layoutKind = "pembroke_building";
                    } else if (formId === "IssuePermitform1" || (printRoot.querySelector("#AppDetails") && printRoot.querySelector("#permitinfo"))) {
                        layoutKind = "sandwich_grid";
                    }

                    const sealEl = printRoot.querySelector('#town_seal, #LogoImg img, .header-logo img, img[src*="town_seal"], img[src*="logos/"]');
                    const rawSealAttr = sealEl?.getAttribute("src") || "";
                    const sealUrl = rawSealAttr && sealEl?.src && /^https?:/i.test(sealEl.src) ? sealEl.src : "";

                    let departmentLines = Array.from(printRoot.querySelectorAll("#AddressDiv > div"))
                        .map((d) => clean(d.textContent))
                        .filter(Boolean);
                    if (departmentLines.length === 0) {
                        departmentLines = Array.from(printRoot.querySelectorAll("#LogoDetails .col-md-8 div, .dept-address"))
                            .map((d) => clean(d.textContent))
                            .filter(Boolean);
                    }

                    const permitTitle = clean(printRoot.querySelector("#permit_type, #fileName")?.textContent);
                    const stateName = clean(printRoot.querySelector("#state_name")?.textContent);
                    const townBannerName = clean(printRoot.querySelector("#town_name")?.textContent);

                    let inspectionHeading = clean(printRoot.querySelector("#inspectionRequiredName")?.textContent);
                    if (!inspectionHeading) {
                        const rightHeads = Array.from(printRoot.querySelectorAll("#RightSectionDiv .InspectionRequiredHeading"))
                            .map((h) => clean(h.textContent))
                            .filter((t) => t && !/^required inspections$/i.test(t));
                        inspectionHeading = rightHeads[0] || "";
                    }

                    const occEl = printRoot.querySelector("#PermitTypeOfOccup");
                    const hasTypeOfOccupancy = Boolean(occEl && !occEl.closest(".display-none"));

                    const plumbingEl = printRoot.querySelector("#PlumbingSection");
                    const hasPlumbingSection = Boolean(
                        plumbingEl &&
                        !plumbingEl.classList.contains("display-none") &&
                        plumbingEl.style.display !== "none"
                    );

                    const allLabels = Array.from(printRoot.querySelectorAll("label"));
                    const declLabel = allLabels.find((l) => /recipient of this permit|agrees to comply/i.test(l.textContent || ""));
                    const noticeLabel = allLabels.find((l) => /all permits approved|24 hours/i.test(l.textContent || ""));
                    const sigLabel = allLabels.find((l) => /code enforcement.*signature|inspector.*signature/i.test(l.textContent || ""));

                    const paymentHeaders = Array.from(
                        printRoot.querySelectorAll("#FeeDetailsTable tr:first-child td, #FeeDetailsTable tr:first-child th, #Feedata tr:first-child td, #Feedata tr:first-child th")
                    )
                        .map((c) => clean(c.textContent))
                        .filter(Boolean);

                    printTemplateMeta = {
                        hasPrintForm: true,
                        formId,
                        layoutKind,
                        sealUrl,
                        departmentLines,
                        permitTitle,
                        stateName,
                        townBannerName,
                        inspectionHeading,
                        hasTypeOfOccupancy,
                        hasPlumbingSection,
                        declarationText: clean(declLabel?.textContent),
                        noticeText: clean(noticeLabel?.textContent),
                        signatureLabel: clean(sigLabel?.textContent),
                        paymentHeaders,
                    };

                    if (layoutKind === "millville_residential") {
                        printTemplateMeta.inspectionRows = Array.from(printRoot.querySelectorAll("#InspectionRecord tbody tr"))
                            .map((tr) => clean(tr.querySelector("td")?.textContent))
                            .filter((t) => t && !/^remarks\b/i.test(t));
                        printTemplateMeta.approvalDepts = Array.from(printRoot.querySelectorAll("#FinalApproval tbody tr"))
                            .map((tr) => clean(tr.querySelector("td")?.textContent))
                            .filter(Boolean);
                        const pegDiv = printRoot.querySelector("#PEGConDiv");
                        printTemplateMeta.hasPEGContractor = Boolean(
                            pegDiv && !pegDiv.classList.contains("display-none") && !pegDiv.closest(".display-none") && pegDiv.style.display !== "none"
                        );
                        const guarLbl = Array.from(printRoot.querySelectorAll("#cert-header label")).find((l) => /guaranty fund|MGL/i.test(l.textContent || ""));
                        printTemplateMeta.guarantyNotice = clean(guarLbl?.textContent);
                        printTemplateMeta.footerClauses = Array.from(printRoot.querySelectorAll("#cert-footer .fontprint"))
                            .map((l) => clean(l.textContent))
                            .filter(Boolean);
                        const postLbl = Array.from(printRoot.querySelectorAll("#cert-footer label")).find((l) => /POST THIS CARD/i.test(l.textContent || ""));
                        const botLbl = Array.from(printRoot.querySelectorAll("#cert-footer label")).find((l) => /pending appeal|proceeding at their own risk/i.test(l.textContent || ""));
                        printTemplateMeta.streetPostNote = clean(postLbl?.textContent);
                        printTemplateMeta.bottomNote = clean(botLbl?.textContent);
                    } else if (layoutKind === "pembroke_building") {
                        const normal = [];
                        const bold = [];
                        let inspectionLine = "";
                        for (const lbl of Array.from(printRoot.querySelectorAll("label"))) {
                            if (lbl.closest("#LeftSectionDiv, #RightSectionDiv, #hidebtns")) continue;
                            const txt = clean(lbl.textContent);
                            if (!txt) continue;
                            if (/inspection line|\b\d{3}[-\s]\d{3}[-\s]\d{4}\b/i.test(txt)) {
                                inspectionLine = txt;
                            } else if (lbl.querySelector("b, strong") || lbl.closest(".text-center")) {
                                bold.push(txt);
                            } else {
                                normal.push(txt);
                            }
                        }
                        printTemplateMeta.noticeParagraphs = { normal, bold, inspectionLine };
                    } else if (layoutKind === "sandwich_grid") {
                        printTemplateMeta.appDetailsHeaders = Array.from(printRoot.querySelectorAll("#AppDetails th"))
                            .map((th) => clean(th.textContent))
                            .filter(Boolean);
                        printTemplateMeta.leftGridRows = Array.from(printRoot.querySelectorAll("#permitinfo tbody tr"))
                            .map((tr) => clean(tr.querySelector("td:first-child")?.textContent))
                            .filter(Boolean);
                        const amendEl = printRoot.querySelector("#amended_on");
                        printTemplateMeta.hasAmendedOn = Boolean(amendEl && !amendEl.closest(".display-none"));
                        const stmtEl = printRoot.querySelector("#InspectionStatement");
                        printTemplateMeta.inspectionStatement = stmtEl && !stmtEl.closest(".display-none") ? clean(stmtEl.textContent) : "";
                        const stEl = Array.from(printRoot.querySelectorAll("b, label")).find((e) => /POST THIS CARD/i.test(e.textContent || ""));
                        printTemplateMeta.streetNote = clean(stEl?.textContent);
                        printTemplateMeta.inspectionBoxes = Array.from(printRoot.querySelectorAll("#GDS > tbody > tr:first-child > td"))
                            .map((td) => {
                                const rows = Array.from(td.querySelectorAll("tr"));
                                if (rows.length === 0) return null;
                                const heading = clean(rows[0].textContent);
                                const items = rows.slice(1).map((r) => clean(r.textContent).split(":")[0].trim()).filter(Boolean);
                                return heading || items.length ? { heading, items } : null;
                            })
                            .filter(Boolean);
                        printTemplateMeta.warningText = clean(printRoot.querySelector("#lbl_disclaimer")?.textContent);
                        printTemplateMeta.footerNote = clean(printRoot.querySelector("#lbl_note")?.textContent);
                    }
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
                    printTemplateMeta,
                    inspectors: Array.from(new Set(inspOpts)),
                    requiredInspections: Array.from(new Set(reqInspOpts)),
                    permitPrefix: prefixMatch ? `${prefixMatch[1]}-` : "",
                };
            });
            await dismissAnyOpenModal();
            return issueExtracted;
        };

        let issuePermit = null;
        let issueInspectors = [];
        const firstIssue = await extractIssuePermitFromRow();
        if (firstIssue) {
            issueInspectors = firstIssue.inspectors;
            issuePermit = {
                printHtml: firstIssue.printHtml,
                printTemplateMeta: firstIssue.printTemplateMeta,
                inspectors: firstIssue.inspectors,
                requiredInspections: firstIssue.requiredInspections,
                permitPrefix: firstIssue.permitPrefix || (rowPermitNum ? `${rowPermitNum}-` : ""),
            };
        }

        // If row 0 had #Issue-Permit locked (e.g. Fee not paid), scan up to 4 more rows for an unlocked #PrintForm;
        // if the selected permit type has no unlocked rows at all, fall back across the town's Permit Issued rows
        // ONLY for printHtml / printTemplateMeta (preserving target permit's fees/sign-offs/inspections/checklist).
        const closeTransactionsPanel = async () => {
            await dismissAnyOpenModal();
            const closeTrans = detailPage.locator('button.close-transaction, .close-transaction, #transaction-protlet button:has-text("Close"), #transportlet a:has-text("CLOSE"), #transportlet button:has-text("CLOSE"), a.btn:has-text("CLOSE")').first();
            if (await closeTrans.isVisible().catch(() => false)) {
                await closeTrans.click({ force: true }).catch(() => { });
                await detailPage.waitForTimeout(400);
            }
        };

        if (issuePermit && !issuePermit.printTemplateMeta?.hasPrintForm) {
            const totalRows = Math.min(await detailPage.locator(eyeRowSelector).count(), 5);
            for (let rowIdx = 1; rowIdx < totalRows; rowIdx++) {
                await closeTransactionsPanel();
                const nextEye = detailPage.locator(eyeRowSelector).nth(rowIdx);
                if ((await nextEye.count()) === 0) break;
                await nextEye.click({ timeout: 5000 }).catch(() => { });
                await detailPage.locator("#transportlet .panel-heading.trans").first().waitFor({ state: "visible", timeout: 10000 }).catch(() => { });
                await detailPage.waitForLoadState("networkidle", { timeout: 6000 }).catch(() => { });
                const retryIssue = await extractIssuePermitFromRow();
                if (retryIssue?.printTemplateMeta?.hasPrintForm) {
                    issueInspectors = Array.from(new Set([...issueInspectors, ...retryIssue.inspectors]));
                    issuePermit = {
                        printHtml: retryIssue.printHtml,
                        printTemplateMeta: retryIssue.printTemplateMeta,
                        inspectors: issueInspectors,
                        requiredInspections: retryIssue.requiredInspections?.length ? retryIssue.requiredInspections : issuePermit.requiredInspections,
                        permitPrefix: retryIssue.permitPrefix || issuePermit.permitPrefix,
                    };
                    break;
                }
            }
        }

        if (issuePermit && !issuePermit.printTemplateMeta?.hasPrintForm) {
            await dismissAnyOpenModal();
            await detailPage.goto(buildingHomeUrl, { waitUntil: "domcontentloaded", timeout: 25000 }).catch(() => { });
            const resetAppType = detailPage.locator("#application_type").first();
            await resetAppType.waitFor({ state: "visible", timeout: 10000 }).catch(() => { });
            const resetStatus = detailPage.locator(".dataTables_scrollHead #application_status, #application_status").first();
            await detailPage
                .waitForFunction(
                    () => Array.from(document.querySelectorAll(".dataTables_scrollHead #application_status option, #application_status option")).some((o) => Boolean(o.value && o.value.trim())),
                    { timeout: 6000 }
                )
                .catch(() => { });
            const fallbackStatusVal = matchedStatusOpt || await resetStatus
                .evaluate((sel) => {
                    const opts = Array.from(sel?.options || []);
                    return opts.find((o) => /permit\s*issued/i.test(o.textContent || ""))?.value ?? "";
                })
                .catch(() => "");
            if (fallbackStatusVal) {
                await resetStatus.selectOption(fallbackStatusVal).catch(() => { });
                await waitForDataTableReload();
            }
            const fallbackRows = Math.min(await detailPage.locator(eyeRowSelector).count(), 5);
            for (let rowIdx = 0; rowIdx < fallbackRows; rowIdx++) {
                await closeTransactionsPanel();
                const nextEye = detailPage.locator(eyeRowSelector).nth(rowIdx);
                if ((await nextEye.count()) === 0) break;
                await nextEye.click({ timeout: 5000 }).catch(() => { });
                await detailPage.locator("#transportlet .panel-heading.trans").first().waitFor({ state: "visible", timeout: 10000 }).catch(() => { });
                await detailPage.waitForLoadState("networkidle", { timeout: 6000 }).catch(() => { });
                const crossIssue = await extractIssuePermitFromRow();
                if (crossIssue?.printTemplateMeta?.hasPrintForm) {
                    const crossMeta = { ...crossIssue.printTemplateMeta, isCrossPermitFallback: true };
                    if (/\bresidential\b/i.test(crossMeta.permitTitle || "") && !/\bresidential\b/i.test(options.permitName || rawForm.heading || "")) {
                        crossMeta.permitTitle = "";
                    }
                    issuePermit = {
                        ...issuePermit,
                        printHtml: crossIssue.printHtml,
                        printTemplateMeta: crossMeta,
                    };
                    break;
                }
            }
        }

        if (inspections.length === 0 && issuePermit?.requiredInspections?.length) {
            inspections = issuePermit.requiredInspections;
        }
        const mergedInspectors = Array.from(new Set([...issueInspectors, ...formInspectors]));
        if (issuePermit) {
            issuePermit.inspectors = mergedInspectors;
        }

        const fallbackTownMeta = await detailPage.evaluate(() => {
            const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
            const sealEl = document.querySelector('#town_seal, #LogoImg img, .header-logo img, img[src*="town_seal"], img[src*="logos/"]');
            const rawSrc = sealEl?.getAttribute("src") || "";
            const sealUrl = rawSrc && sealEl?.src && /^https?:/i.test(sealEl.src) ? sealEl.src : "";
            const departmentLines = Array.from(document.querySelectorAll("#AddressDiv > div")).map((d) => clean(d.textContent)).filter(Boolean);
            return { sealUrl, departmentLines };
        }).catch(() => ({ sealUrl: "", departmentLines: [] }));

        const townMeta = {
            sealUrl: issuePermit?.printTemplateMeta?.sealUrl || issueCO?.sealUrl || fallbackTownMeta.sealUrl || "",
            departmentLines: (issuePermit?.printTemplateMeta?.departmentLines?.length
                ? issuePermit.printTemplateMeta.departmentLines
                : issueCO?.departmentLines?.length
                    ? issueCO.departmentLines
                    : fallbackTownMeta.departmentLines) || [],
        };

        const hasAmendmentPanel = (await detailPage.locator('#transportlet [id*="Amend" i], #transportlet [data-transaction-name*="Amend" i]').count()) > 0;
        const hasAmendment = Boolean(hasAmendmentInStatuses || hasAmendmentPanel);
        const hasCOStatus = Boolean(hasCOInStatuses || issueCO);

        console.log(
            `[BackOffice] Scraped permit=${targetOptionValue}: depts=${signOffDepts.length}, checklist=${checklistItems.length}, fees=${feeItems.length}, issue=${Boolean(issuePermit)}(${issuePermit?.printTemplateMeta?.layoutKind || "none"}), inspections=${inspections.length}, co=${issueCO?.controls?.length || 0}, amend=${hasAmendment}`
        );

        return {
            sourceApplicationUrl: buildingHomeUrl,
            matchedPermitValue: targetOptionValue,
            townMeta,
            signOffDepts,
            checklistItems,
            feeItems,
            issuePermit,
            issueCO,
            hasAmendment,
            hasCOStatus,
            inspections,
        };
    } finally {
        if (createdNewTab) {
            await detailPage.close().catch(() => { });
        } else {
            await detailPage.goto(rawForm.url, { waitUntil: "domcontentloaded", timeout: 15000 }).catch(() => { });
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
    options.onProgress?.({ phase: "dom", label: "Extracting HTML form sections (Fast - No AI)..." });
    const rawForm = await extractRawFormSections(page);
    const baseActivities = rawForm.sections.map((sec) => ({
        ActivityName: sec.sectionName,
        Fields: sec.fields.map((f) => normalizeSampleField({ Name: f.name }, f)),
    }));
    const enrichedActivities = applySampleJsonLogic(baseActivities, rawForm);

    let backOffice = options.backOffice || null;
    if (!backOffice && options.includeBackOffice !== false && /^https?:/i.test(rawForm.url)) {
        options.onProgress?.({
            phase: "backoffice",
            label: "Inspecting BuildingHome (Sign-off, Fee, Issue Permit, Inspections)...",
        });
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

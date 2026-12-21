// =========================================================
// 1. SCHEMES DATABASE (MODULE 1)
// =========================================================
const MAHADBT_SCHEMES = [
  {
    id: "ebc_shahu",
    name: "Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti Yojna (EBC)",
    department: "Directorate of Technical Education (DTE)",
    benefit: "Tuition and exam fee assistance (rates vary by eligibility and course)",
    rules: {
      categories: ["OPEN", "SEBC", "EWS"],
      maxIncome: 800000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "domicile", name: "Maharashtra Domicile Certificate", rule: "Submit a domicile certificate issued by an authorized official, as required by the current application." },
      { id: "income", name: "Annual Family Income Certificate", rule: "The official listing asks for the previous-year family annual income certificate from an authorized official." },
      { id: "cap", name: "CAP Allotment Letter", rule: "Must show Admission through Centralized Admission Process (CAP)." },
      { id: "marksheet10", name: "10th (SSC) Marksheet", rule: "Clear scan, < 256 KB PDF." },
      { id: "marksheet12", name: "12th (HSC) / Diploma Marksheet", rule: "Clear scan, < 256 KB PDF." },
      { id: "ration", name: "Family Declaration (Maximum 2 Beneficiaries)", rule: "The official listing requires an undertaking about the number of family members receiving the benefit." }
    ],
    commonTraps: [
      "Management / Institute-level quota students are NOT eligible for EBC.",
      "Use an income certificate from the authority specified by the current official rules."
    ]
  },
  {
    id: "obc_postmatric",
    name: "Post Matric Scholarship to OBC Students",
    department: "OBC, SEBC, VJNT & SBC Welfare Department",
    benefit: "Tuition/exam fee reimbursement and maintenance allowance; amounts vary by course and institution",
    rules: {
      categories: ["OBC"],
      maxIncome: 250000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Caste Certificate", rule: "Issued by Competent Authority in Maharashtra." },
      { id: "income", name: "Income Certificate / Income Declaration", rule: "Annual family income should be at or below ₹2.5 lakh for this scheme." },
      { id: "validity", name: "Caste Validity Certificate (Professional Courses)", rule: "Required for professional degree and professional postgraduate courses.", conditional: true },
      { id: "marksheet12", name: "SSC / HSC / Previous Exam Marksheet", rule: "Submit the marksheet required for your current level of study." },
      { id: "ration", name: "Ration Card / Beneficiary Declaration", rule: "Used to identify the number of children benefiting from scholarships." }
    ],
    commonTraps: [
      "The official listing sets this scheme's income ceiling at ₹2.5 lakh, not ₹8 lakh.",
      "CAP is specified for professional courses; course, attendance, renewal and institution rules also apply."
    ]
  },
  {
    id: "obc_tuition_fees",
    name: "Tuition Fees and Examination Fees to OBC Students",
    department: "OBC, SEBC, VJNT & SBC Welfare Department",
    benefit: "Tuition and examination fee assistance; coverage depends on course and current rules",
    rules: {
      categories: ["OBC"],
      maxIncome: 800000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Caste Certificate", rule: "Issued by the competent Maharashtra authority." },
      { id: "income", name: "Income Certificate", rule: "Annual family income should be within the scheme limit; verify the current limit and required certificate." },
      { id: "ncl", name: "Non-Creamy Layer Certificate", rule: "Confirm the current scheme's NCL requirement and certificate validity." },
      { id: "cap", name: "CAP Allotment Letter", rule: "Required for applicable professional-course admissions; verify current course rules." }
    ],
    commonTraps: [
      "This is a separate tuition/examination-fee scheme from the OBC Post Matric Scholarship, whose income ceiling is ₹2.5 lakh.",
      "Course, institution, admission, NCL, and other conditions are not fully checked by this prototype; confirm eligibility on the official portal."
    ]
  },
  {
    id: "vjnt_postmatric",
    name: "Post Matric Scholarship to VJNT Students",
    department: "VJNT, OBC and SBC Welfare Department",
    benefit: "Tuition/exam fee reimbursement and maintenance allowance; amounts vary by course and institution",
    rules: {
      categories: ["VJNT"],
      maxIncome: 250000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Caste Certificate", rule: "Issued by the competent Maharashtra authority." },
      { id: "income", name: "Income Certificate / Income Declaration", rule: "Annual family income should be at or below ₹2.5 lakh for this scheme." },
      { id: "validity", name: "Caste Validity Certificate (Professional Courses)", rule: "Required for professional degree and professional postgraduate courses.", conditional: true },
      { id: "marksheet12", name: "SSC / HSC / Previous Exam Marksheet", rule: "Submit the marksheet required for your current level of study." },
      { id: "ration", name: "Ration Card / Beneficiary Declaration", rule: "Used to identify the number of children benefiting from scholarships." }
    ],
    commonTraps: [
      "This VJNT post-matric scheme has a separate income limit from the EBC scheme.",
      "CAP is specified for professional courses; course, attendance, renewal and institution rules also apply."
    ]
  },
  {
    id: "vjnt_tuition_fees",
    name: "Tuition Fees and Examination Fees to VJNT Students",
    department: "OBC, VJNT & SBC Welfare Department",
    benefit: "Tuition and examination fee assistance; coverage depends on course and current rules",
    rules: {
      categories: ["VJNT"],
      maxIncome: 800000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Caste Certificate", rule: "Issued by the competent Maharashtra authority." },
      { id: "income", name: "Income Certificate", rule: "Annual family income should be within the scheme limit; verify the current limit and required certificate." },
      { id: "ncl", name: "Non-Creamy Layer Certificate", rule: "Confirm the current scheme's NCL requirement and certificate validity." },
      { id: "cap", name: "CAP Allotment Letter", rule: "Required for applicable professional-course admissions; verify current course rules." }
    ],
    commonTraps: [
      "This fee-assistance scheme is separate from the VJNT Post Matric Scholarship, whose income ceiling is ₹2.5 lakh.",
      "Course, institution, admission, NCL, and other conditions are not fully checked by this prototype; confirm eligibility on the official portal."
    ]
  },
  {
    id: "sbc_postmatric",
    name: "Post Matric Scholarship to SBC Students",
    department: "VJNT, OBC and SBC Welfare Department",
    benefit: "Tuition/exam fee reimbursement and maintenance allowance; amounts vary by course and institution",
    rules: {
      categories: ["SBC"],
      maxIncome: 250000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Caste Certificate", rule: "Issued by the competent Maharashtra authority." },
      { id: "income", name: "Income Certificate / Income Declaration", rule: "Annual family income should be at or below ₹2.5 lakh for this scheme." },
      { id: "validity", name: "Caste Validity Certificate (Professional Courses)", rule: "Required for professional degree and professional postgraduate courses.", conditional: true },
      { id: "marksheet12", name: "SSC / HSC / Previous Exam Marksheet", rule: "Submit the marksheet required for your current level of study." },
      { id: "ration", name: "Ration Card / Beneficiary Declaration", rule: "Used to identify the number of children benefiting from scholarships." }
    ],
    commonTraps: [
      "This SBC post-matric scheme has a separate income limit from the EBC scheme.",
      "CAP is specified for professional courses; course, attendance, renewal and institution rules also apply."
    ]
  },
  {
    id: "sbc_tuition_fees",
    name: "Tuition Fees and Examination Fees to SBC Students",
    department: "OBC, VJNT & SBC Welfare Department",
    benefit: "Tuition and examination fee assistance; coverage depends on course and current rules",
    rules: {
      categories: ["SBC"],
      maxIncome: 800000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Caste Certificate", rule: "Issued by the competent Maharashtra authority." },
      { id: "income", name: "Income Certificate", rule: "Annual family income should be within the scheme limit; verify the current limit and required certificate." },
      { id: "ncl", name: "Non-Creamy Layer Certificate", rule: "Confirm the current scheme's NCL requirement and certificate validity." },
      { id: "cap", name: "CAP Allotment Letter", rule: "Required for applicable professional-course admissions; verify current course rules." }
    ],
    commonTraps: [
      "This fee-assistance scheme is separate from the SBC Post Matric Scholarship, whose income ceiling is ₹2.5 lakh.",
      "Course, institution, admission, NCL, and other conditions are not fully checked by this prototype; confirm eligibility on the official portal."
    ]
  },
  {
    id: "sc_postmatric",
    name: "Government of India Post-Matric Scholarship (SC)",
    department: "Social Justice and Special Assistance Department",
    benefit: "Post-matric scholarship support; coverage and amount depend on current rules",
    rules: {
      categories: ["SC"],
      maxIncome: 250000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Caste Certificate", rule: "Issued by Maharashtra Competent Authority." },
      { id: "validity", name: "Caste Validity Certificate (Professional Courses)", rule: "Required for professional courses according to the official listing.", conditional: true },
      { id: "income", name: "Income Certificate (Tehsildar)", rule: "Under ₹2.5 Lakh for Post-Matric Scholarship (above ₹2.5L shifts to Freeship scheme)." },
      { id: "cap", name: "CAP Allotment Letter", rule: "Proof of CAP admission." }
    ],
    commonTraps: [
      "If family income is above ₹2.5 Lakh, select 'Tuition Fee & Exam Fee (Freeship)' instead of Post-Matric Scholarship."
    ]
  },
  {
    id: "sc_freeship",
    name: "Post-Matric Tuition Fee and Examination Fee (Freeship)",
    department: "Social Justice and Special Assistance Department",
    benefit: "Tuition and examination fee assistance; coverage depends on course and current rules",
    rules: {
      categories: ["SC"],
      minIncome: 250001,
      maxIncome: 800000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Caste Certificate", rule: "Issued by Maharashtra Competent Authority." },
      { id: "income", name: "Income Certificate", rule: "For this freeship path, family income is above the ₹2.5 lakh post-matric scholarship ceiling; confirm current rules." },
      { id: "validity", name: "Caste Validity Certificate (Professional Courses)", rule: "Required for professional courses according to the official listing.", conditional: true },
      { id: "cap", name: "CAP Allotment Letter", rule: "Proof of admission; verify current admission and course conditions." }
    ],
    commonTraps: [
      "This is the separate freeship path for SC students whose income is above the Post-Matric Scholarship ceiling.",
      "Course, institution, admission, and other requirements are not fully checked by this prototype; verify the official scheme listing."
    ]
  },
  {
    id: "st_postmatric",
    name: "Post Matric Scholarship Scheme (Government of India) (ST)",
    department: "Tribal Development Department",
    benefit: "Post-matric scholarship and maintenance support; amounts depend on course and student status",
    rules: {
      categories: ["ST"],
      maxIncome: 250000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Caste Certificate", rule: "The official listing requires a Scheduled Tribe certificate." },
      { id: "income", name: "Income Certificate", rule: "Annual family income should be at or below ₹2.5 lakh for this scheme." },
      { id: "marksheet12", name: "Previous Examination Marksheet", rule: "The official listing requires the previous year's marksheet." },
      { id: "validity", name: "Caste Validity Certificate (Professional Courses)", rule: "Required for professional courses according to the official listing.", conditional: true }
    ],
    commonTraps: [
      "The official listing limits this scholarship to ST applicants with family income up to ₹2.5 lakh.",
      "Renewal depends on the previous year's academic result; verify the current year's detailed conditions."
    ]
  },
  {
    id: "st_freeship",
    name: "Tuition Fee & Exam Fee for Tribal Students (Freeship)",
    department: "Tribal Development Department",
    benefit: "Tuition and examination fee assistance; coverage depends on course and current rules",
    rules: {
      categories: ["ST"],
      minIncome: 250001,
      maxIncome: 800000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Scheduled Tribe Certificate", rule: "Issued by the competent Maharashtra authority." },
      { id: "income", name: "Income Certificate", rule: "Confirm the current freeship income rules and required certificate." },
      { id: "validity", name: "Caste Validity Certificate (Professional Courses)", rule: "Required for professional courses according to the official listing.", conditional: true },
      { id: "cap", name: "CAP Allotment Letter", rule: "Proof of admission; verify current admission and course conditions." }
    ],
    commonTraps: [
      "This is separate from the ST Post Matric Scholarship, which has a ₹2.5 lakh income ceiling.",
      "Course, institution, admission, and other requirements are not fully checked by this prototype; verify the official scheme listing."
    ]
  },
  {
    id: "panjabrao_hostel",
    name: "Dr. Panjabrao Deshmukh Vasatigruh Nirvah Bhatta Yojana",
    department: "DTE (Higher & Technical Education); Medical Education courses from AY 2026–27",
    benefit: "City-wise hostel maintenance allowance: ₹38,000–₹60,000 per year",
    rules: {
      categories: ["OPEN", "EBC", "EWS", "SEBC"],
      maxIncome: 800000,
      admissionTypes: ["CAP"],
      hostelRequired: true
    },
    documents: [
      { id: "domicile", name: "Maharashtra Domicile Certificate", rule: "Maharashtra domicile is required for this scheme." },
      { id: "income", name: "Annual Family Income Certificate", rule: "Annual family income must be within the scheme limit; submit the required income certificate." },
      { id: "cap", name: "CAP Allotment Letter", rule: "Must show Admission through Centralized Admission Process (CAP)." },
      { id: "marksheet10", name: "10th (SSC) Marksheet", rule: "Clear scan, < 256 KB PDF." },
      { id: "marksheet12", name: "12th (HSC) / Diploma Marksheet", rule: "Clear scan, < 256 KB PDF." },
      { id: "parentproof", name: "Alpabhudharak (Marginal Farmer) Certificate", rule: "For priority, provide this certificate if claiming marginal-farmer status; wards of registered labourers should provide applicable labour registration proof.", conditional: true },
      { id: "ration", name: "Family Declaration (Maximum 2 Beneficiaries)", rule: "No more than two children from a family may receive the benefit." },
      { id: "hostel", name: "PG/Hostel Agreement", rule: "Provide valid agreement or residence proof for the hostel, PG, or rented room." }
    ],
    commonTraps: [
      "Eligible categories listed here are EBC, SEBC, EWS, and Open; family income must be no more than ₹8 lakh per year.",
      "Private/deemed universities are excluded. This prototype does not ask institution type, so verify this condition before relying on a match.",
      "Tier 1 (Mumbai City/Suburbs, Navi Mumbai, Thane, Pune, Pimpri-Chinchwad, Nagpur): ₹60,000 (food ₹32,000; residence ₹20,000; subsistence ₹8,000).",
      "Tier 2 (other revenue divisional cities and remaining C-class municipal areas): ₹51,000 (food ₹28,000; residence ₹15,000; subsistence ₹8,000).",
      "Tier 3 (other districts): ₹43,000 (food ₹25,000; residence ₹12,000; subsistence ₹6,000).",
      "Tier 4 (talukas): ₹38,000 (food ₹23,000; residence ₹10,000; subsistence ₹5,000).",
      "DTE has used these revised rates since AY 2023–24. Medical Education courses were approved on 25 Nov 2026 (GR dated 2 Dec 2026), effective AY 2026–27.",
      "For renewal, at least 50% attendance is required. Confirm current rates, course coverage, and proof requirements on the official portal."
    ]
  }
];

const COMMON_SCHEME_DOCUMENTS = [
  {
    id: "common_ncl_certificate",
    name: "Non-Creamy Layer (NCL) Certificate",
    rule: "Required only for categories or schemes that ask for it; confirm applicability and enter its valid-until date.",
    conditional: true
  },
  {
    id: "common_gap_certificate",
    name: "Gap Certificate (issued within the last 2 years)",
    rule: "If there is a gap in education, provide a gap certificate issued within the last two years.",
    conditional: true
  },
  {
    id: "common_ration_card",
    name: "Ration Card",
    rule: "Keep a clear copy ready; confirm whether it is required for your scheme.",
    conditional: true
  },
  {
    id: "common_school_leaving",
    name: "School Leaving Certificate",
    rule: "Keep it ready as supporting education/residence proof; confirm current scheme requirements.",
    conditional: true
  },
  {
    id: "common_college_fee_receipt",
    name: "College Fee Receipt",
    rule: "Keep the current academic year's college fee receipt; confirm current scheme requirements.",
    conditional: true
  }
];

function getSchemeDocuments(scheme) {
  return scheme.documents.concat(COMMON_SCHEME_DOCUMENTS);
}

// =========================================================
// 2. TAB SWITCHER & MODULE 1 LOGIC
// =========================================================
let schemeFinderCompleted = false;

function setDependentModulesEnabled(enabled) {
  schemeFinderCompleted = enabled;
  ["doccheck", "errors"].forEach(id => {
    const tab = document.getElementById(`tab-${id}`);
    tab.disabled = !enabled;
    tab.setAttribute("aria-disabled", String(!enabled));
    tab.title = enabled ? "" : "Complete Scheme Finder to unlock";
  });
}

function invalidateSchemeFinder() {
  if (!schemeFinderCompleted) return;

  setDependentModulesEnabled(false);
  localStorage.removeItem("matchedSchemes");
  localStorage.removeItem("schemeFinderAnswers");

  const resultsBox = document.getElementById("wizard-results");
  resultsBox.classList.remove("hidden");
  resultsBox.innerHTML = `
    <div class="alert-warn">
      <p>Your answers changed. Submit Scheme Finder again to refresh your matches and unlock the next pages.</p>
    </div>
  `;
  const accessMessage = document.getElementById("module-access-message");
  accessMessage.className = "alert-warn";
  accessMessage.textContent = "Your answers changed. Submit Scheme Finder again to unlock the next pages.";
}

function switchTab(tabName) {
  if (tabName !== "wizard" && !schemeFinderCompleted) {
    const accessMessage = document.getElementById("module-access-message");
    accessMessage.className = "alert-warn";
    accessMessage.textContent = "Complete every Scheme Finder choice and submit the form before opening the next pages.";
    document.getElementById("eligibility-form").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  closeDecoderResult();
  ["wizard", "doccheck", "errors"].forEach(id => {
    document.getElementById(`view-${id}`).classList.add("hidden");
    document.getElementById(`tab-${id}`).classList.remove("is-active");
  });

  document.getElementById(`view-${tabName}`).classList.remove("hidden");
  document.getElementById(`tab-${tabName}`).classList.add("is-active");

  if (tabName === "doccheck") {
    renderDocumentReadinessTracker();
  } else if (tabName === "errors") {
    renderErrorPresets();
  }
}

document.getElementById("eligibility-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const category = document.getElementById("input-category").value;
  const incomeRanges = {
    "under-100000": { min: 0, max: 99999 },
    "100000-250000": { min: 100000, max: 250000 },
    "250001-800000": { min: 250001, max: 800000 },
    "above-800000": { min: 800001, max: Infinity }
  };
  const incomeRange = incomeRanges[document.getElementById("input-income").value];
  const admission = document.getElementById("input-admission").value;
  const isHosteller = document.getElementById("input-hostel").value === "yes";

  localStorage.setItem("schemeFinderAnswers", JSON.stringify({
    category,
    income: document.getElementById("input-income").value,
    admission,
    hostel: document.getElementById("input-hostel").value
  }));

  const resultsBox = document.getElementById("wizard-results");
  resultsBox.classList.remove("hidden");
  localStorage.removeItem("matchedSchemes");
  setDependentModulesEnabled(true);
  const accessMessage = document.getElementById("module-access-message");
  accessMessage.className = "alert-ok";
  accessMessage.textContent = "Scheme Finder is complete. Document Pre-Flight and Error Decoder are now unlocked.";

  if (admission === "MGMT") {
    resultsBox.innerHTML = `
      <div class="alert-warn">
        <h3>⚠️ Management / Institute Quota Alert</h3>
        <p>This prototype only matches the listed CAP-admission schemes. It cannot determine eligibility for management or institute-level admissions. Check the current official scheme rules for other options.</p>
      </div>
    `;
    return;
  }

  const matched = MAHADBT_SCHEMES.filter(scheme => {
    const catMatch = scheme.rules.categories.includes(category);
    const minIncome = scheme.rules.minIncome || 0;
    const incMatch = incomeRange.min <= scheme.rules.maxIncome && incomeRange.max >= minIncome;
    const hostelMatch = scheme.rules.hostelRequired ? isHosteller : true;
    return catMatch && incMatch && hostelMatch;
  });

  if (matched.length === 0) {
    resultsBox.innerHTML = `
      <div class="alert-error">
        <h3>No Listed Schemes Matched These Answers</h3>
        <p>This prototype's limited rule set found no match. That does not determine that you are ineligible; other schemes or updated rules may apply. Check the current official MahaDBT listings.</p>
      </div>
    `;
    return;
  }

  const incomeCapAmbiguous = matched.some(scheme => incomeRange.max > scheme.rules.maxIncome);
  localStorage.setItem("matchedSchemes", JSON.stringify(matched));

  resultsBox.innerHTML = (incomeCapAmbiguous ? `
    <div class="alert-warn">
      <p>The selected income range includes amounts above one or more listed schemes' income caps. Your exact income may change these possible matches; verify the current official limit.</p>
    </div>
  ` : "") + matched.map(scheme => `
    <div class="card">
      <div class="scheme-head">
        <div>
          <span class="badge badge-warn">Possible match from prototype rules</span>
          <h3 class="card-title" style="margin-top:8px;">${scheme.name}</h3>
          <p class="card-subtitle">Department: <strong>${scheme.department}</strong></p>
        </div>
        <div class="scheme-benefit">Benefit: ${scheme.benefit}</div>
      </div>

      <div style="margin-top:14px;">
        <h4 class="audit-label">Scheme Documents &amp; Common Preparation Items</h4>
        <ul class="checklist">
          ${getSchemeDocuments(scheme).map(doc => `
            <li class="checklist-item">
              <input type="checkbox" />
              <div>
                <strong>${doc.name}</strong>
                <div class="card-subtitle">${doc.rule}</div>
              </div>
            </li>
          `).join("")}
        </ul>
      </div>

      <div class="trap-box">
        <h4>Official Conditions to Verify</h4>
        <ul>
          ${scheme.commonTraps.map(trap => `<li>${trap}</li>`).join("")}
        </ul>
      </div>
    </div>
  `).join("") + `
    <div class="align-end">
      <button type="button" onclick="switchTab('doccheck')" class="btn btn-emerald btn-lg">
        Proceed to Step 2: Verify &amp; Compress Documents →
      </button>
    </div>
  `;
});

document.getElementById("eligibility-form").addEventListener("change", invalidateSchemeFinder);

function restoreSchemeFinderAnswers() {
  const savedAnswers = localStorage.getItem("schemeFinderAnswers");
  if (!savedAnswers) return;

  let answers;
  try {
    answers = JSON.parse(savedAnswers);
  } catch (error) {
    console.error("Could not restore saved Scheme Finder answers.", error);
    const message = document.getElementById("module-access-message");
    message.className = "alert-error";
    message.textContent = "Saved Scheme Finder answers could not be restored. Please fill in the choices again.";
    return;
  }

  const fields = {
    category: document.getElementById("input-category"),
    income: document.getElementById("input-income"),
    admission: document.getElementById("input-admission"),
    hostel: document.getElementById("input-hostel")
  };
  const validAnswers = Boolean(answers && typeof answers === "object") &&
    Object.entries(fields).every(([key, field]) =>
      typeof answers[key] === "string" &&
      [...field.options].some(option => option.value === answers[key])
    );

  if (!validAnswers) {
    const message = document.getElementById("module-access-message");
    message.className = "alert-error";
    message.textContent = "Saved Scheme Finder answers are invalid. Please fill in the choices again.";
    return;
  }

  Object.entries(fields).forEach(([key, field]) => {
    field.value = answers[key];
  });
  document.getElementById("eligibility-form").requestSubmit();
}

restoreSchemeFinderAnswers();

// =========================================================
// 3. MODULE 2: CLIENT-SIDE COMPRESSOR (< 256 KB) & OCR
// =========================================================
function formatBytes(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function getDataUrlByteLength(dataUrl) {
  const base64 = dataUrl.split(",")[1] || "";
  const padding = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
  return Math.floor(base64.length * 3 / 4) - padding;
}

let activeCompressedFileUrl = null;

function showCompressorError(resultBox, message) {
  resultBox.classList.remove("hidden");
  resultBox.innerHTML = `<div class="alert-error" role="alert">${escapeHtml(message)}</div>`;
}

async function compressImageToCanvas(file, maxWidth, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = event => {
      const img = new Image();
      img.onload = () => {
        if (!img.naturalWidth || !img.naturalHeight) {
          reject(new Error("The selected file is not a readable image."));
          return;
        }

        const scale = Math.min(1, maxWidth / img.width, 1800 / img.height);
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Your browser could not prepare the image for compression."));
          return;
        }

        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        try {
          const dataUrl = canvas.toDataURL("image/jpeg", quality);
          resolve({ dataUrl, width, height });
        } catch (error) {
          reject(error);
        }
      };
      img.onerror = () => reject(new Error("The selected file is not a supported image."));
      if (typeof event.target.result !== "string") {
        reject(new Error("The selected image could not be read."));
        return;
      }
      img.src = event.target.result;
    };
    reader.onerror = () => reject(new Error("The selected image could not be read."));
    reader.readAsDataURL(file);
  });
}

async function processAndCompressFile() {
  const fileInput = document.getElementById("compress-file-input");
  const docType = document.getElementById("compress-doc-type").value;
  const resultBox = document.getElementById("compress-result-box");
  const processButton = document.getElementById("compress-submit-btn");

  if (activeCompressedFileUrl) {
    URL.revokeObjectURL(activeCompressedFileUrl);
    activeCompressedFileUrl = null;
  }

  if (!fileInput.files || !fileInput.files[0]) {
    showCompressorError(resultBox, "Select an image file before starting.");
    return;
  }

  const file = fileInput.files[0];
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    showCompressorError(resultBox, "This tool accepts image files only. Select a JPG, PNG, or WebP image.");
    return;
  }
  if (file.size === 0) {
    showCompressorError(resultBox, "The selected file is empty. Choose another image.");
    return;
  }
  if (file.size > 25 * 1024 * 1024) {
    showCompressorError(resultBox, "This image is over 25 MB. Choose a smaller image to avoid using too much device memory.");
    return;
  }

  const originalSize = file.size;

  processButton.disabled = true;
  resultBox.classList.remove("hidden");
  resultBox.innerHTML = `
    <div class="processing-message" role="status" aria-live="polite">
      <span class="spinner"></span>
      Preparing ${escapeHtml(file.name)} (${formatBytes(originalSize)})...
    </div>
  `;

  try {
    let downloadUrl = "";
    let downloadName = "";
    let finalBytes = 0;
    let targetLabel = "≤ 256 KB PDF";

    if (docType === "Applicant_Photo") {
      targetLabel = "5 KB – 20 KB JPEG";
      let quality = 0.6;
      let maxW = 240;
      let res = await compressImageToCanvas(file, maxW, quality);
      finalBytes = getDataUrlByteLength(res.dataUrl);

      while (finalBytes > 19500 && quality > 0.15) {
        quality = Math.max(0.15, quality - 0.1);
        maxW = Math.max(140, maxW - 30);
        res = await compressImageToCanvas(file, maxW, quality);
        finalBytes = getDataUrlByteLength(res.dataUrl);
      }
      downloadUrl = res.dataUrl;
      downloadName = `${docType}_MahaDBT.jpg`;
    } else {
      const jsPDF = window.jspdf && window.jspdf.jsPDF;
      if (typeof jsPDF !== "function") {
        throw new Error("The PDF tool did not load. Check your internet connection and reload the page.");
      }

      let quality = 0.72;
      let maxW = 1240;
      let pdfBlob = null;

      for (let attempt = 0; attempt < 5; attempt++) {
        const res = await compressImageToCanvas(file, maxW, quality);
        const orientation = res.width > res.height ? "l" : "p";
        const pdf = new jsPDF({ orientation, unit: "px", format: [res.width, res.height] });
        pdf.addImage(res.dataUrl, "JPEG", 0, 0, res.width, res.height, undefined, "FAST");
        pdfBlob = pdf.output("blob");
        finalBytes = pdfBlob.size;

        if (finalBytes <= 250 * 1024) break;
        quality -= 0.14;
        maxW = Math.round(maxW * 0.8);
      }

      if (!pdfBlob) {
        throw new Error("The PDF could not be created from this image.");
      }
      downloadUrl = URL.createObjectURL(pdfBlob);
      activeCompressedFileUrl = downloadUrl;
      downloadName = `${docType}_MahaDBT.pdf`;
    }

    let extractedText = "";
    let ocrNotice = "";
    if (docType !== "Applicant_Photo") {
      if (typeof Tesseract === "undefined") {
        ocrNotice = "OCR is unavailable; the file was compressed, but text was not checked.";
      } else {
        resultBox.innerHTML = `
          <div class="processing-message" role="status" aria-live="polite">
            <span class="spinner"></span>
            Running an OCR preview. Always check the downloaded file against your original.
          </div>
        `;
        try {
          const ocrRes = await Tesseract.recognize(file, "eng");
          extractedText = (ocrRes.data.text || "").trim();
          if (!extractedText) {
            ocrNotice = "OCR did not detect readable text. Verify the document manually.";
          }
        } catch (err) {
          ocrNotice = `OCR could not run: ${err instanceof Error ? err.message : String(err)}`;
        }
      }
    }

    const savingsPct = Math.max(0, Math.round((1 - finalBytes / originalSize) * 100));
    const withinTargetSize = docType === "Applicant_Photo"
      ? (finalBytes >= 5 * 1024 && finalBytes <= 20 * 1024)
      : (finalBytes <= 256 * 1024);

    resultBox.innerHTML = `
      <div class="compress-summary">
        <div>
          <div class="badge-group">
            <span class="badge ${withinTargetSize ? "badge-ok" : "badge-warn"}">
              ${withinTargetSize ? "File size within target" : "Size outside target — check manually"}
            </span>
            <span class="card-subtitle">Target: ${targetLabel}</span>
          </div>
          <p style="margin:6px 0 0;font-size:14px;font-weight:600;">
            Original: <span class="strike">${formatBytes(originalSize)}</span>
            → Ready File: <strong style="color:#047857;">${formatBytes(finalBytes)}</strong>
            <span class="card-subtitle">(${savingsPct}% smaller)</span>
          </p>
        </div>
        <a href="${downloadUrl}" download="${downloadName}" class="btn btn-emerald">
          ⬇ Download ${downloadName}
        </a>
      </div>
      ${ocrNotice ? `<p class="card-subtitle">${escapeHtml(ocrNotice)}</p>` : ""}
      ${extractedText ? `
        <div class="ocr-preview">
          <span class="audit-label">OCR Extracted Text Preview (Check against the original document)</span>
          <pre>${escapeHtml(extractedText.slice(0, 500))}</pre>
        </div>
      ` : ""}
    `;
  } catch (err) {
    if (activeCompressedFileUrl) {
      URL.revokeObjectURL(activeCompressedFileUrl);
      activeCompressedFileUrl = null;
    }
    showCompressorError(resultBox, `Could not prepare this file: ${err instanceof Error ? err.message : String(err)}`);
  } finally {
    processButton.disabled = false;
  }
}

function renderDocumentReadinessTracker() {
  const container = document.getElementById("doccheck-checklist-container");
  const titleEl = document.getElementById("doccheck-scheme-title");
  let schemes;
  let progress;
  try {
    schemes = JSON.parse(localStorage.getItem("matchedSchemes") || "[]");
    progress = JSON.parse(localStorage.getItem("documentReadiness") || "{}");
    if (
      !Array.isArray(schemes) ||
      !schemes.every(scheme => scheme && typeof scheme.id === "string" && Array.isArray(scheme.documents)) ||
      !progress ||
      typeof progress !== "object" ||
      Array.isArray(progress)
    ) {
      throw new Error("Saved checklist data has an unexpected format.");
    }
  } catch (error) {
    console.error("Could not load saved document readiness data.", error);
    titleEl.textContent = "Document Readiness Tracker";
    container.innerHTML = `
      <div class="alert-error" role="alert">
        Saved checklist data could not be read. Your notes were not changed; check this browser's saved site data and try again.
      </div>
    `;
    return;
  }

  if (schemes.length === 0) {
    titleEl.textContent = "Document Readiness Tracker";
    container.innerHTML = `
      <div class="banner-card" style="padding:0;border:0;box-shadow:none;">
        <div>
          <h3 class="section-title">No Scheme Selected Yet in Step 1</h3>
          <p class="card-subtitle">Find a scheme first to get a document list tailored to your category and answers.</p>
        </div>
        <button type="button" onclick="switchTab('wizard')" class="btn btn-ghost-indigo btn-sm">
          ← Go to Scheme Finder
        </button>
      </div>
    `;
    return;
  }

  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  const compressorTypes = {
    income: "Income_Certificate",
    domicile: "Domicile_Certificate",
    cap: "CAP_Allotment",
    marksheet10: "Marksheet_10th_12th",
    marksheet12: "Marksheet_10th_12th",
    caste: "Caste_NCL_Validity",
    validity: "Caste_NCL_Validity",
    ncl: "Caste_NCL_Validity",
    common_ncl_certificate: "Caste_NCL_Validity",
    common_gap_certificate: "Gap_Certificate",
    common_ration_card: "Ration_Card",
    common_school_leaving: "School_Leaving_Certificate",
    common_college_fee_receipt: "College_Fee_Receipt"
  };
  const dayOptions = Array.from({ length: 31 }, (_, index) => index + 1);
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const documentsByScheme = schemes.map(scheme => ({
    scheme,
    documents: getSchemeDocuments(scheme).map(document => {
      const key = `${scheme.id}:${document.id}`;
      const stored = progress[key] || {};
      const allowedStatuses = ["not_started", "ready", "missing", "renewal"];
      if (document.conditional) allowedStatuses.push("not_applicable");
      const status = allowedStatuses.includes(stored.status) ? stored.status : "not_started";
      const expiry = typeof stored.expiry === "string" ? stored.expiry : "";
      const requiresExpiry = document.id === "income" || document.id === "ncl" || document.id === "common_ncl_certificate";
      const expiryParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(expiry);
      const expiryDate = expiryParts
        ? new Date(Number(expiryParts[1]), Number(expiryParts[2]) - 1, Number(expiryParts[3]))
        : null;
      const validExpiry = Boolean(expiryParts) &&
        expiryDate.getFullYear() === Number(expiryParts[1]) &&
        expiryDate.getMonth() === Number(expiryParts[2]) - 1 &&
        expiryDate.getDate() === Number(expiryParts[3]);
      const expired = requiresExpiry && validExpiry && expiry < today;
      const expiryMissing = requiresExpiry && status === "ready" && !validExpiry;
      const isNotApplicable = status === "not_applicable";
      const isReady = status === "ready" && (!requiresExpiry || (validExpiry && !expired));
      const isAccountedFor = isReady || isNotApplicable;
      const statusLabels = {
        not_started: "Not started",
        ready: "Have it",
        missing: "Missing",
        renewal: "Needs renewal",
        not_applicable: "Not applicable"
      };

      return {
        ...document,
        key,
        status,
        statusLabel: expired ? "Expired — renew" : expiryMissing ? "Add expiry date" : statusLabels[status],
        expiry,
        validExpiry,
        expiryDateParts: expiryParts,
        requiresExpiry,
        expired,
        expiryMissing,
        isReady,
        isNotApplicable,
        isAccountedFor,
        compressorType: compressorTypes[document.id]
      };
    })
  }));
  const documents = documentsByScheme.reduce((all, group) => all.concat(group.documents), []);
  const readyCount = documents.filter(document => document.isAccountedFor).length;
  const pendingCount = documents.length - readyCount;
  const nextDocument = documents.find(document => !document.isAccountedFor);
  let nextAction = "All listed items are accounted for. Confirm the latest requirements on the official MahaDBT portal before applying.";
  if (nextDocument) {
    if (nextDocument.expired || nextDocument.status === "renewal") {
      nextAction = `Renew your ${nextDocument.name}.`;
    } else if (nextDocument.status === "missing") {
      nextAction = `Obtain your ${nextDocument.name}.`;
    } else if (nextDocument.expiryMissing) {
      nextAction = `Enter the valid-until date for your ${nextDocument.name}.`;
    } else {
      nextAction = `Check whether you have your ${nextDocument.name}, then update its status.`;
    }
  }

  titleEl.textContent = `Readiness Tracker for: ${schemes.map(scheme => scheme.name).join(" + ")}`;
  container.innerHTML = `
    <div class="readiness-summary">
      <div class="readiness-summary-head">
        <div>
          <h3 class="section-title">Your application document progress</h3>
          <p class="card-subtitle">${readyCount} of ${documents.length} items ready or marked not applicable · ${pendingCount} need attention</p>
        </div>
        <span class="badge ${pendingCount === 0 ? "badge-ok" : "badge-info"}">${pendingCount === 0 ? "All items accounted for" : `${pendingCount} remaining`}</span>
      </div>
      <progress class="readiness-progress" value="${readyCount}" max="${documents.length}" aria-label="Checklist items accounted for"></progress>
      <p class="readiness-next-step"><strong>Next step:</strong> ${escapeHtml(nextAction)}</p>
      <p class="card-subtitle">Statuses and dates are your own notes; this tracker does not inspect or verify the actual documents.</p>
    </div>
    <div class="stack-sm">
      ${documentsByScheme.map(group => `
        <div class="synced-group">
          <div class="eyebrow" style="margin-bottom:8px;">${escapeHtml(group.scheme.name)}</div>
          <div class="stack-sm">
            ${group.documents.map(document => `
              <article class="readiness-row ${document.isReady ? "is-ready" : document.isNotApplicable ? "is-not-applicable" : document.expired || document.status === "renewal" ? "needs-renewal" : ""}">
                <div class="readiness-document">
                  <div class="readiness-document-head">
                    <strong>${escapeHtml(document.name)}</strong>
                    <span class="badge ${document.isReady ? "badge-ok" : document.isNotApplicable ? "badge-neutral" : document.expired || document.status === "renewal" ? "badge-warn" : document.status === "missing" ? "badge-error" : "badge-neutral"}">${document.statusLabel}</span>
                  </div>
                  <p class="card-subtitle">${escapeHtml(document.rule)}</p>
                  ${document.expiryMissing ? '<p class="readiness-help">Add the certificate expiry date before this item counts as ready.</p>' : ""}
                  ${document.expired ? '<p class="readiness-help">This date has passed. Renew the certificate and update its expiry date.</p>' : ""}
                  ${document.compressorType ? `<button type="button" class="btn btn-ghost-indigo btn-sm readiness-prepare" onclick="prepareDocument('${document.compressorType}')">Prepare PDF</button>` : ""}
                </div>
                <div class="readiness-controls">
                  <div class="field">
                    <label for="readiness-status-${document.key}">Your status</label>
                    <select id="readiness-status-${document.key}" onchange="updateDocumentReadiness('${group.scheme.id}', '${document.id}', 'status', this.value)">
                      <option value="not_started" ${document.status === "not_started" ? "selected" : ""}>Not started</option>
                      <option value="ready" ${document.status === "ready" ? "selected" : ""}>Have it</option>
                      <option value="missing" ${document.status === "missing" ? "selected" : ""}>Missing</option>
                      <option value="renewal" ${document.status === "renewal" ? "selected" : ""}>Needs renewal</option>
                      ${document.conditional ? `<option value="not_applicable" ${document.status === "not_applicable" ? "selected" : ""}>Not applicable</option>` : ""}
                    </select>
                  </div>
                  ${document.requiresExpiry && document.status === "ready" ? `
                    <div class="field">
                      <span class="expiry-group-label" id="readiness-expiry-label-${document.key}">Valid until</span>
                      <div class="date-entry-grid" role="group" aria-labelledby="readiness-expiry-label-${document.key}">
                        <div class="field">
                          <label for="readiness-expiry-${document.key}-day">Day</label>
                          <select id="readiness-expiry-${document.key}-day" aria-label="Day" onchange="updateDocumentExpiry('${group.scheme.id}', '${document.id}')">
                            <option value="">DD</option>
                            ${dayOptions.map(day => {
                              const dayValue = String(day).padStart(2, "0");
                              return `<option value="${dayValue}" ${document.validExpiry && document.expiryDateParts[3] === dayValue ? "selected" : ""}>${dayValue}</option>`;
                            }).join("")}
                          </select>
                        </div>
                        <div class="field">
                          <label for="readiness-expiry-${document.key}-month">Month</label>
                          <select id="readiness-expiry-${document.key}-month" aria-label="Month" onchange="updateDocumentExpiry('${group.scheme.id}', '${document.id}')">
                            <option value="">Month</option>
                            ${monthNames.map((monthName, index) => {
                              const monthValue = String(index + 1).padStart(2, "0");
                              return `<option value="${monthValue}" ${document.validExpiry && document.expiryDateParts[2] === monthValue ? "selected" : ""}>${monthName}</option>`;
                            }).join("")}
                          </select>
                        </div>
                        <div class="field date-year-field">
                          <label for="readiness-expiry-${document.key}-year">Year</label>
                          <input type="number" id="readiness-expiry-${document.key}-year" min="1900" max="9999" step="1" inputmode="numeric" placeholder="YYYY" value="${document.validExpiry ? escapeHtml(document.expiryDateParts[1]) : ""}" aria-describedby="readiness-expiry-help-${document.key} readiness-expiry-error-${document.key}" onchange="updateDocumentExpiry('${group.scheme.id}', '${document.id}')" />
                        </div>
                      </div>
                      <p id="readiness-expiry-help-${document.key}" class="card-subtitle">Enter the year directly using all four digits.</p>
                      <p id="readiness-expiry-error-${document.key}" class="readiness-help hidden" role="alert"></p>
                    </div>
                  ` : ""}
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function updateDocumentExpiry(schemeId, documentId) {
  const key = `${schemeId}:${documentId}`;
  const day = document.getElementById(`readiness-expiry-${key}-day`).value;
  const month = document.getElementById(`readiness-expiry-${key}-month`).value;
  const yearInput = document.getElementById(`readiness-expiry-${key}-year`);
  const year = yearInput.value.trim();
  const errorMessage = document.getElementById(`readiness-expiry-error-${key}`);

  if (!day || !month || !/^\d{4}$/.test(year) || Number(year) < 1900 || Number(year) > 9999) {
    errorMessage.textContent = "Enter a day, month, and four-digit year. The previous saved date stays unchanged until this date is valid.";
    errorMessage.classList.remove("hidden");
    return;
  }

  const date = new Date(Number(year), Number(month) - 1, Number(day));
  if (
    date.getFullYear() !== Number(year) ||
    date.getMonth() !== Number(month) - 1 ||
    date.getDate() !== Number(day)
  ) {
    errorMessage.textContent = "That date does not exist. Check the day, month, and year; the previous saved date stays unchanged.";
    errorMessage.classList.remove("hidden");
    return;
  }

  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
  updateDocumentReadiness(schemeId, documentId, "expiry", `${year}-${month}-${day}`);
}

function updateDocumentReadiness(schemeId, documentId, field, value) {
  const activeElementId = document.activeElement && document.activeElement.id;
  const progress = JSON.parse(localStorage.getItem("documentReadiness") || "{}");
  const key = `${schemeId}:${documentId}`;
  const record = progress[key] || { status: "not_started", expiry: "" };
  const scheme = MAHADBT_SCHEMES.find(item => item.id === schemeId);
  const documentDefinition = scheme && scheme.documents.find(item => item.id === documentId);
  const allowedStatuses = ["not_started", "ready", "missing", "renewal"];
  if (documentDefinition && documentDefinition.conditional) allowedStatuses.push("not_applicable");

  if (field === "status" && allowedStatuses.includes(value)) {
    record.status = value;
  } else if (field === "expiry") {
    record.expiry = value;
  } else {
    return;
  }

  progress[key] = record;
  localStorage.setItem("documentReadiness", JSON.stringify(progress));
  renderDocumentReadinessTracker();
  if (activeElementId) {
    document.getElementById(activeElementId)?.focus({ preventScroll: true });
  }
}

function prepareDocument(documentType) {
  const selector = document.getElementById("compress-doc-type");
  selector.value = documentType;
  document.getElementById("compressor-card").scrollIntoView({ behavior: "smooth", block: "start" });
  selector.focus({ preventScroll: true });
}

// =========================================================
// MODULE 3 (UPGRADED): MahaDBT ERROR & "SENT-BACK" DECODER
// Exact code/phrase matching + 12 targeted playbooks (EN / MR)
// =========================================================

const MAHADBT_ERROR_PLAYBOOK = [
  {
    id: "error_100_kyc_mismatch",
    exactCodes: ["100", "error 100", "err-100", "kyc mismatch", "demographic"],
    phrases: ["name mismatch", "dob mismatch", "aadhaar mismatch", "demographic failed"],
    keywords: ["100", "kyc", "demographic", "name", "dob", "birth"],
    category: "Aadhaar e-KYC",
    severity: "High",
    en: {
      title: "Aadhaar e-KYC Demographic Mismatch (Error 100)",
      cause: "Details entered in your MahaDBT profile/form do not match your Aadhaar demographic record (spelling, middle name, DOB, or gender).",
      steps: [
        "Open your Aadhaar card/e-Aadhaar and verify exact spelling, middle name, and Date of Birth.",
        "Update the MahaDBT profile fields to match Aadhaar where allowed—do not force-submit conflicting details.",
        "If the physical Aadhaar itself is wrong, update Aadhaar first (via Seva Kendra) before re-verifying."
      ]
    },
    mr: {
      title: "आधार e-KYC माहिती जुळत नाही (Error 100)",
      cause: "MahaDBT अर्जातील नाव, जन्मतारीख किंवा इतर तपशील आधारमधील नोंदीशी जुळत नाहीत.",
      steps: [
        "e-Aadhaar वरील अचूक नाव, मधले नाव आणि जन्मतारीख तपासा.",
        "पोर्टलवर परवानगी असेल तिथे आधारप्रमाणे माहिती दुरुस्त करा.",
        "आधार कार्डवरच चूक असल्यास आधी आधार अद्ययावत करा."
      ]
    }
  },
  {
    id: "error_910_biometric_mv",
    exactCodes: ["910", "error 910", "err-910", "pi element", "mv value"],
    phrases: ["biometric failed", "fingerprint not captured", "device error"],
    keywords: ["910", "biometric", "fingerprint", "scanner", "rd", "morpho", "mantra"],
    category: "Aadhaar e-KYC",
    severity: "Medium",
    en: {
      title: "Biometric / RD Service Authentication Glitch (Error 910)",
      cause: "Temporary scanner/RD service failure, stale browser session, or peak-hour UIDAI/portal timeout.",
      steps: [
        "Retry during off-peak hours in an incognito/fresh browser window after clearing cache.",
        "Switch to OTP-based e-KYC if the step allows it, or try another CSC/device with updated RD service.",
        "Clean and dry fingertips; if locked, check Aadhaar lock status on myAadhaar."
      ]
    },
    mr: {
      title: "बायोमेट्रिक / RD सर्व्हिस त्रुटी (Error 910)",
      cause: "स्कॅनर/RD सर्व्हिस समस्या, जुना कॅशे किंवा गर्दीच्या वेळी सर्व्हर टाइमआउटमुळे ही त्रुटी येते.",
      steps: [
        "कॅशे साफ करून नवीन/Incognito विंडोमध्ये कमी गर्दीच्या वेळी पुन्हा प्रयत्न करा.",
        "पर्याय असल्यास OTP e-KYC वापरा किंवा अद्ययावत RD सर्व्हिस असलेल्या केंद्रावर जा.",
        "बोटे स्वच्छ कोरडी ठेवा आणि myAadhaar वर लॉक स्थिती तपासा."
      ]
    }
  },
  {
    id: "npci_code_32_34_37",
    exactCodes: ["32", "34", "37", "30", "31", "npci", "npci inactive", "uidai mapped"],
    phrases: ["not seeded", "aadhaar seeding", "dbt inactive", "mapper failed", "bank not mapped"],
    keywords: ["npci", "seed", "seeding", "dbt", "mapper", "bank", "ifsc", "mapped"],
    category: "DBT / Bank",
    severity: "High",
    en: {
      title: "NPCI Aadhaar Mapper Inactive / Rejected (Codes 30–37)",
      cause: "Your bank account may have KYC/passbook linking, but it is not actively mapped as the DBT beneficiary in NPCI (or account is closed/merged/dormant).",
      steps: [
        "Verify DBT/Bank Seeding status on myAadhaar (ensure the account is in the student's own name).",
        "If the bank merged or IFSC changed, visit the branch and submit an NPCI Aadhaar seeding/re-seeding mandate.",
        "Wait for the next NPCI sync cycle; if branches delay, check an active DBT-ready account (e.g., IPPB) per institute rules."
      ]
    },
    mr: {
      title: "NPCI आधार मॅपर बंद / नाकारले (कोड 30–37)",
      cause: "खात्याला KYC असले तरी NPCI DBT मॅपरमध्ये सक्रिय सीडिंग नसेल (किंवा खाते बंद/विलीन झाले असेल) तर रक्कम अडकते.",
      steps: [
        "myAadhaar वर बँक सीडिंग स्थिती तपासा (खाते विद्यार्थ्यांच्याच नावावर हवे).",
        "बँक विलीन झाली असल्यास शाखेत NPCI आधार सीडिंग/री-सीडिंग अर्ज द्या.",
        "पुढील NPCI अपडेटची प्रतीक्षा करा; गरज पडल्यास कॉलेजच्या नियमांनुसार पर्यायी खाते तपासा."
      ]
    }
  },
  {
    id: "barcode_aaple_sarkar",
    exactCodes: ["barcode", "aaple sarkar", "mahait", "certificate not found"],
    phrases: ["barcode fetch failed", "certificate number invalid", "unable to fetch certificate"],
    keywords: ["barcode", "fetch", "certificate", "aaple", "sarkar", "number"],
    category: "Certificates",
    severity: "High",
    en: {
      title: "Certificate Barcode / Portal Fetch Failure",
      cause: "Certificate number/year format mismatch, unverified draft copy, or temporary Aaple Sarkar ↔ MahaDBT fetch lag.",
      steps: [
        "Confirm the certificate has a valid barcode/reference number and matches the exact certificate type slot.",
        "Re-check digits/slashes in the certificate number and academic/financial year selector.",
        "If the portal allows manual upload/re-verify, attach a clear scan and note the barcode for scrutiny."
      ]
    },
    mr: {
      title: "प्रमाणपत्र बारकोड / पोर्टलवरून न सापडणे",
      cause: "प्रमाणपत्र क्रमांक/वर्षात फरक, अपूर्ण प्रत किंवा आपले सरकार ↔ MahaDBT सिंक उशीर यामुळे असे होते.",
      steps: [
        "प्रमाणपत्रावर स्पष्ट बारकोड/संदर्भ क्रमांक आहे का आणि योग्य रकान्यात भरला आहे का ते तपासा.",
        "क्रमांकातील अंक व शैक्षणिक/आर्थिक वर्ष पुन्हा तपासा.",
        "पर्याय असल्यास स्पष्ट प्रत जोडून छाननीसाठी बारकोड नोंदवून ठेवा."
      ]
    }
  },
  {
    id: "income_authority_expired",
    exactCodes: ["talathi", "sarpanch", "gramsevak", "8 lakh", "2.5 lakh"],
    phrases: ["income expired", "income certificate invalid", "authority not valid"],
    keywords: ["income", "tehsildar", "expired", "validity", "lakh", "salary"],
    category: "Income Cert",
    severity: "High",
    en: {
      title: "Income Certificate Authority, Cap, or Expiry Issue",
      cause: "Local-level signatures (Talathi/Sarpanch/Gramsevak) instead of competent authority, expired validity, or income exceeding scheme slab.",
      steps: [
        "Check that the certificate is issued by the competent authority (e.g., Tehsildar/Naib Tehsildar/SDM as required).",
        "Confirm it covers the required financial/academic year and is within your scheme's income limit.",
        "Apply for renewal/re-issuance before resubmitting; do not edit figures manually."
      ]
    },
    mr: {
      title: "उत्पन्न प्रमाणपत्र प्राधिकरण, मर्यादा किंवा मुदत समस्या",
      cause: "सक्षम प्राधिकाऱ्याऐवजी स्थानिक सही, मुदत संपणे किंवा योजनेच्या उत्पन्न मर्यादेपेक्षा जास्त उत्पन्न.",
      steps: [
        "प्रमाणपत्र सक्षम प्राधिकाऱ्याचे (तहसीलदार/नायब तहसीलदार इ.) असल्याची खात्री करा.",
        "आर्थिक/शैक्षणिक वर्षाची मुदत आणि योजनेची मर्यादा तपासा.",
        "आकडे न बदलता नवीन/नूतनीकरण केलेले प्रमाणपत्र घ्या."
      ]
    }
  },
  {
    id: "ncl_validity_missing",
    exactCodes: ["ncl", "non creamy", "cvc", "validity certificate"],
    phrases: ["ncl expired", "validity missing", "caste validity"],
    keywords: ["ncl", "creamy", "validity", "caste", "obc", "vjnt", "sbc", "sebc"],
    category: "Category Docs",
    severity: "High",
    en: {
      title: "Non-Creamy Layer (NCL) or Caste Validity Issue",
      cause: "Expired NCL validity (commonly checked through 31st March of the cycle) or missing Caste Validity / 1st-year receipt for professional courses.",
      steps: [
        "Check your category's exact rule for Caste Validity vs. receipt (especially in Engineering/Pharmacy/Medical).",
        "Verify NCL expiry date; renew NCL if expired.",
        "Upload both front/back or full validity pages clearly without cropping."
      ]
    },
    mr: {
      title: "नॉन-क्रिमी लेयर (NCL) किंवा जात वैधता समस्या",
      cause: "NCL ची मुदत संपणे किंवा व्यावसायिक अभ्यासक्रमासाठी जात वैधता/पावती नसणे.",
      steps: [
        "तुमच्या प्रवर्गासाठी जात वैधता/पावतीचा नियम तपासा.",
        "NCL ची मुदत संपली असल्यास नूतनीकरण करा.",
        "संपूर्ण प्रमाणपत्र न कापता स्पष्ट अपलोड करा."
      ]
    }
  },
  {
    id: "file_size_format_reject",
    exactCodes: ["256 kb", "256kb", "jpeg", "pdf size"],
    phrases: ["file size exceeded", "invalid file format", "upload failed"],
    keywords: ["size", "kb", "mb", "pdf", "jpg", "jpeg", "upload", "blur", "scan"],
    category: "File Specs",
    severity: "Medium",
    en: {
      title: "File Size / Format Upload Rejection",
      cause: "Uploaded PDF exceeds MahaDBT's size limit (typically < 256 KB), photo is outside the target JPEG range, or scan is corrupted/encrypted.",
      steps: [
        "Remove password protection/encryption from downloaded PDFs and re-export.",
        "Compress documents under 256 KB (and passport photo to the required JPEG range) using Module 2.",
        "Verify the downloaded file opens cleanly before uploading."
      ]
    },
    mr: {
      title: "फाइल साईज / फॉरमॅटमुळे अपलोड नाकारले जाणे",
      cause: "PDF मर्यादेपेक्षा मोठी असणे (साधारण < 256 KB), फोटो साईज चुकीची असणे किंवा फाइल लॉक/खराब असणे.",
      steps: [
        "PDF वरील पासवर्ड/लॉक काढून पुन्हा सेव्ह करा.",
        "Module 2 वापरून कागदपत्रे < 256 KB मध्ये कॉम्प्रेस करा.",
        "अपलोड करण्यापूर्वी फाइल उघडून स्पष्टता तपासा."
      ]
    }
  },
  {
    id: "sent_back_resubmit",
    exactCodes: ["sent back", "re-apply", "resubmit"],
    phrases: ["sent back by institute", "scrutiny remark", "under scrutiny"],
    keywords: ["sent", "back", "scrutiny", "remark", "resubmit", "reject", "rejected"],
    category: "Scrutiny",
    severity: "Medium",
    en: {
      title: "Sent Back by Scrutiny / Resubmission Required",
      cause: "The verifier returned your existing form for a specific fix—usually not a permanent rejection if acted on in time.",
      steps: [
        "Read the exact remark line-by-line; do NOT create a new MahaDBT account or duplicate form.",
        "Fix the flagged field AND replace the corresponding document if needed.",
        "Click Resubmit/Re-apply and re-check that status moves back to scrutiny/pending."
      ]
    },
    mr: {
      title: "छाननीमधून 'Sent Back' / पुन्हा सादर करणे आवश्यक",
      cause: "अधिकाऱ्याने विशिष्ट दुरुस्तीसाठी अर्ज परत पाठवला आहे; वेळेवर दुरुस्ती केल्यास अर्ज पुढे जातो.",
      steps: [
        "टिप्पणी काळजीपूर्वक वाचा; नवीन डुप्लिकेट अर्ज किंवा खाते बनवू नका.",
        "सांगितलेला बदल करून गरज असल्यास नवीन कागदपत्र जोडा.",
        "Resubmit/Re-apply करून स्थिती बदलल्याची खात्री करा."
      ]
    }
  },
  {
    id: "wrong_scheme_quota",
    exactCodes: ["mgmt", "management", "cap", "spot", "hostel"],
    phrases: ["wrong scheme", "not eligible", "institute level", "day scholar"],
    keywords: ["scheme", "quota", "admission", "hostel", "eligible", "ebc", "freeship"],
    category: "Eligibility",
    severity: "High",
    en: {
      title: "Scheme / Admission Quota / Hostel Mismatch",
      cause: "Applying under a CAP-only scheme with Management/Spot admission, wrong income slab (e.g., Scholarship vs. Freeship), or hostel claim mismatch.",
      steps: [
        "Cross-check your CAP allotment/admission receipt and category against Module 1.",
        "Confirm hostel/PG eligibility before claiming hostel maintenance allowances.",
        "If unsure which scheme fits, consult your college scholarship coordinator before locking."
      ]
    },
    mr: {
      title: "योजना / प्रवेश कोटा / वसतिगृह जुळत नसणे",
      cause: "नॉन-CAP प्रवेशासाठी CAP योजना निवडणे, चुकीचा उत्पन्न टप्पा किंवा वसतिगृह नियमात फरक.",
      steps: [
        "प्रवेश पावती व प्रवर्ग तपासून Module 1 शी जुळवून घ्या.",
        "वसतिगृह/PG भत्त्यापूर्वी अटी तपासा.",
        "अर्ज लॉक करण्यापूर्वी कॉलेजच्या शिष्यवृत्ती विभागाशी खात्री करा."
      ]
    }
  },
  {
    id: "portal_outage",
    exactCodes: ["404", "500", "502", "503", "504", "website error", "server error", "service unavailable"],
    phrases: [
      "website not working", "website is not working", "website down", "site is down",
      "site not working", "site is not working", "website isn't working",
      "mahadbt is not working", "mahadbt down", "portal is down", "portal not working",
      "portal is not working", "server is down", "server is not responding",
      "page is not loading", "website unavailable", "cannot access website",
      "can't access website", "error on website", "error coming on website",
      "website can't be reached", "site can't be reached"
    ],
    keywords: ["website", "error", "outage", "unavailable", "not loading", "not working"],
    category: "Portal / Server",
    severity: "Low",
    en: {
      title: "MahaDBT Website or Server Temporarily Unavailable",
      cause: "The portal may be busy, under maintenance, or experiencing a connection problem. This decoder cannot confirm the portal's live status or whether a submission reached the server.",
      steps: [
        "Don't panic or repeatedly submit. For a 404/page-not-found message, reopen the official portal from its homepage. If the form is open and Save Draft is available, save it and confirm the draft/status is visible.",
        "Note your application/acknowledgement ID and take a screenshot of the message. Avoid creating a duplicate application while the status is unclear.",
        "Wait and try again later. If a deadline is close, contact the official MahaDBT helpdesk or your college scholarship/nodal officer using contact details from the official site."
      ]
    },
    mr: {
      title: "MahaDBT वेबसाइट किंवा सर्व्हर तात्पुरता उपलब्ध नाही",
      cause: "पोर्टलवर गर्दी, देखभाल किंवा कनेक्शनची समस्या असू शकते. पोर्टलची सध्याची स्थिती किंवा अर्ज सर्व्हरपर्यंत पोहोचला आहे का हे हा डीकोडर तपासू शकत नाही.",
      steps: [
        "घाबरू नका आणि वारंवार Submit करू नका. 404/Page Not Found दिसल्यास अधिकृत मुख्य पोर्टलवरून पुन्हा उघडा. फॉर्म उघडा असल्यास Save Draft पर्याय वापरून स्थिती जतन झाल्याची खात्री करा.",
        "Application/Acknowledgement ID लिहून ठेवा आणि त्रुटीचा स्क्रीनशॉट घ्या. स्थिती स्पष्ट होईपर्यंत डुप्लिकेट अर्ज करू नका.",
        "थोड्या वेळाने पुन्हा प्रयत्न करा. अंतिम तारीख जवळ असल्यास अधिकृत MahaDBT हेल्पडेस्क किंवा कॉलेजच्या शिष्यवृत्ती/नोडल अधिकाऱ्याशी अधिकृत संकेतस्थळावरील संपर्काद्वारे बोला."
      ]
    }
  },
  {
    id: "new_applicant_getting_started",
    exactCodes: [
      "new user", "new applicant", "first time applicant", "create account",
      "register", "registration", "maha id", "guide me to fill the form",
      "how to fill the form", "how to apply"
    ],
    phrases: [
      "guide me to fill the form", "guide me to fill form", "how do i fill the form",
      "guide to fill the form", "help me fill the form", "help me fill form",
      "how to fill the form", "i am new", "first time applicant", "new to maha dbt",
      "how to apply", "create maha id", "make maha id", "how to register",
      "where do i start", "create an account"
    ],
    keywords: ["new applicant", "new user", "registration", "maha id", "first time"],
    category: "Getting Started",
    severity: "Info",
    en: {
      title: "Getting Started: Create an Account and Begin an Application",
      cause: "If you have never used MahaDBT, start with account registration on the official portal. The exact labels and steps can change, so follow the instructions currently shown there.",
      steps: [
        "Open the official MahaDBT website yourself and choose its current new-user/new-applicant registration option. Do not use a link from an unknown message.",
        "Complete only the identity and contact verification requested by the portal, then create and securely store your login credentials. Never share your password or OTP.",
        "Sign in, complete the profile details the portal asks for, and review the current scheme requirements with your college scholarship office if unsure.",
        "Start the relevant application, enter details from your documents, upload the required files, and use Save Draft if you are not ready to submit. Keep your application/acknowledgement ID."
      ]
    },
    mr: {
      title: "सुरुवात: खाते तयार करा आणि अर्ज सुरू करा",
      cause: "MahaDBT प्रथमच वापरत असल्यास अधिकृत पोर्टलवर खाते नोंदणीपासून सुरुवात करा. स्क्रीनवरील नावे आणि पायऱ्या बदलू शकतात, त्यामुळे सध्याच्या अधिकृत सूचनांचे पालन करा.",
      steps: [
        "अधिकृत MahaDBT संकेतस्थळ स्वतः उघडा आणि सध्याचा New User/New Applicant नोंदणी पर्याय निवडा. अनोळखी संदेशातील लिंक वापरू नका.",
        "पोर्टलने मागितलेली ओळख व संपर्क पडताळणी पूर्ण करून लॉगिन माहिती सुरक्षित ठेवा. पासवर्ड किंवा OTP कोणालाही सांगू नका.",
        "लॉगिन करून पोर्टलने मागितलेली प्रोफाइल माहिती भरा. योजना निवडण्याबाबत शंका असल्यास कॉलेजच्या शिष्यवृत्ती विभागाशी खात्री करा.",
        "योग्य अर्ज सुरू करा, कागदपत्रांनुसार माहिती भरा आणि आवश्यक फाइल अपलोड करा. लगेच Submit करायचे नसल्यास Save Draft वापरा व Application/Acknowledgement ID जतन करा."
      ]
    }
  },
  {
    id: "portal_session_otp",
    exactCodes: ["otp", "timeout"],
    phrases: ["session expired", "otp not received", "site cant be reached"],
    keywords: ["portal", "login", "otp", "server", "timeout", "stuck", "pending", "ddo"],
    category: "Portal / Queue",
    severity: "Low",
    en: {
      title: "Portal Timeout, OTP Delay, or Normal Scrutiny Queue",
      cause: "OTP delivery or login sessions can be delayed. A 'Pending' application may also be waiting in the normal Institute → DDO/Department → DBT review process.",
      steps: [
        "If an OTP is delayed, wait before requesting another and use only the latest code. Never share an OTP or password.",
        "If your session expired, sign in again through the official portal and continue the existing application; avoid creating a duplicate.",
        "For a 'Pending' status, keep your Application ID and check the official status. Contact your college scholarship desk if it remains pending near a deadline."
      ]
    },
    mr: {
      title: "पोर्टल टाइमआउट, OTP उशीर किंवा छाननी रांग",
      cause: "OTP उशिरा येऊ शकतो किंवा लॉगिन सत्र संपुष्टात येऊ शकते. 'Pending' अर्ज महाविद्यालय → विभाग → DBT छाननी प्रक्रियेत असू शकतो.",
      steps: [
        "OTP उशिरा आल्यास दुसरा मागण्यापूर्वी थांबा आणि फक्त नवीनतम कोड वापरा. OTP किंवा पासवर्ड कोणालाही सांगू नका.",
        "सत्र संपल्यास अधिकृत पोर्टलवरून पुन्हा लॉगिन करून जुना अर्ज सुरू ठेवा; डुप्लिकेट अर्ज करू नका.",
        "'Pending' स्थितीसाठी Application ID जतन करून अधिकृत स्थिती तपासा. अंतिम तारीख जवळ असूनही स्थिती न बदलल्यास कॉलेजच्या शिष्यवृत्ती विभागाशी संपर्क साधा."
      ]
    }
  }
];

const UNKNOWN_PORTAL_ERROR_GUIDE = {
  category: "Portal / Error Code",
  en: {
    title: "Unrecognized Portal Error Code",
    cause: "This code is not in the decoder's guide. It does not by itself prove the portal is down or that your application failed.",
    steps: [
      "Check that you are on the official MahaDBT website. If the application is open and Save Draft is available, save it and confirm its status.",
      "Keep the exact error code, a screenshot, and your application/acknowledgement ID. Do not repeatedly submit or create a duplicate while the status is unclear.",
      "Try again later if the portal appears unavailable. If the error continues or a deadline is close, contact the official helpdesk or your college scholarship/nodal officer."
    ]
  },
  mr: {
    title: "ओळखता न आलेला पोर्टल त्रुटी कोड",
    cause: "हा कोड डीकोडरच्या मार्गदर्शिकेत नाही. केवळ या कोडवरून पोर्टल बंद आहे किंवा अर्ज अयशस्वी झाला आहे असे निश्चित होत नाही.",
    steps: [
      "तुम्ही अधिकृत MahaDBT वेबसाइटवर आहात याची खात्री करा. अर्ज उघडा असल्यास Save Draft वापरून स्थिती जतन झाल्याची खात्री करा.",
      "अचूक त्रुटी कोड, स्क्रीनशॉट आणि Application/Acknowledgement ID जतन करा. स्थिती स्पष्ट होईपर्यंत वारंवार Submit किंवा डुप्लिकेट अर्ज करू नका.",
      "पोर्टल उपलब्ध नसल्यास थोड्या वेळाने पुन्हा प्रयत्न करा. त्रुटी कायम राहिल्यास किंवा अंतिम तारीख जवळ असल्यास अधिकृत हेल्पडेस्क किंवा कॉलेजच्या शिष्यवृत्ती/नोडल अधिकाऱ्याशी संपर्क साधा."
    ]
  }
};

let decoderLang = "en";
let decoderReturnFocus = null;

function showDecoderModal(box, content) {
  if (box.classList.contains("hidden")) {
    decoderReturnFocus = document.activeElement;
  }

  document.body.classList.add("decoder-modal-open");
  const topbar = document.querySelector(".topbar");
  const headerBottom = topbar ? Math.max(0, topbar.getBoundingClientRect().bottom) : 0;
  box.classList.remove("hidden");
  box.classList.add("decoder-modal-backdrop");
  box.style.setProperty("--decoder-header-bottom", `${headerBottom}px`);
  box.setAttribute("role", "presentation");
  box.innerHTML = `
    <div class="decoder-dialog" role="dialog" aria-modal="true" aria-labelledby="decoder-dialog-title" tabindex="-1">
      <button type="button" class="decoder-dialog-close" aria-label="${decoderLang === "mr" ? "बंद करा" : "Close"}" onclick="closeDecoderResult()">×</button>
      ${content}
    </div>
  `;
  box.onclick = event => {
    if (event.target === box) closeDecoderResult();
  };
  document.addEventListener("keydown", handleDecoderModalKeydown);
  box.querySelector(".decoder-dialog-close").focus();
}

function closeDecoderResult() {
  const box = document.getElementById("error-decoder-result");
  if (!box || box.classList.contains("hidden")) return;

  box.classList.add("hidden");
  box.classList.remove("decoder-modal-backdrop");
  box.removeAttribute("role");
  box.style.removeProperty("--decoder-header-bottom");
  box.innerHTML = "";
  box.onclick = null;
  document.body.classList.remove("decoder-modal-open");
  document.removeEventListener("keydown", handleDecoderModalKeydown);

  if (decoderReturnFocus && decoderReturnFocus.isConnected) {
    decoderReturnFocus.focus();
  }
  decoderReturnFocus = null;
}

function handleDecoderModalKeydown(event) {
  const box = document.getElementById("error-decoder-result");
  if (!box || box.classList.contains("hidden")) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeDecoderResult();
    return;
  }

  if (event.key === "Tab") {
    const focusable = [...box.querySelectorAll("button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])")];
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}

function setDecoderLang(lang) {
  decoderLang = lang;
  document.getElementById("btn-lang-en")?.classList.toggle("is-active", lang === "en");
  document.getElementById("btn-lang-mr")?.classList.toggle("is-active", lang === "mr");
  renderErrorPresets();
  const input = document.getElementById("error-remark-input");
  if (input && input.value.trim()) {
    decodeErrorRemark();
  }
}

function renderErrorPresets() {
  const container = document.getElementById("error-presets");
  if (!container) return;

  container.innerHTML = MAHADBT_ERROR_PLAYBOOK.map(item => {
    const content = item[decoderLang];
    return `
      <button type="button" onclick="selectErrorPreset('${item.id}')" class="preset-card">
        <div class="preset-card-top">
          <span class="badge badge-info">${item.category}</span>
          <span class="card-subtitle" style="margin:0;">${item.severity}</span>
        </div>
        <strong class="section-title">${content.title}</strong>
      </button>
    `;
  }).join("");
}

function selectErrorPreset(id) {
  const found = MAHADBT_ERROR_PLAYBOOK.find(x => x.id === id);
  if (!found) return;
  document.getElementById("error-remark-input").value = found[decoderLang].title;
  renderDecodedCard(found, "preset");
}

function scorePlaybookEntry(entry, raw) {
  let score = 0;
  let matchedBy = null;

  for (const code of entry.exactCodes || []) {
    const pattern = new RegExp(`(^|[^a-z0-9])${code.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`, "i");
    if (pattern.test(raw)) {
      score += 20;
      matchedBy = "exact";
    }
  }

  for (const phrase of entry.phrases || []) {
    if (raw.includes(phrase)) {
      score += 10;
      matchedBy = matchedBy || "phrase";
    }
  }

  for (const kw of entry.keywords || []) {
    if (raw.includes(kw)) {
      score += 2;
      matchedBy = matchedBy || "keyword";
    }
  }

  return { score, matchedBy };
}

function decodeErrorRemark() {
  const input = document.getElementById("error-remark-input");
  const message = document.getElementById("decoder-input-message");
  const raw = (input?.value || "").toLowerCase().trim();
  if (!raw) {
    message.textContent = "Enter an error, question, or portal remark to get guidance.";
    message.classList.remove("hidden");
    input.focus();
    return;
  }
  message.textContent = "";
  message.classList.add("hidden");

  const ranked = MAHADBT_ERROR_PLAYBOOK
    .map(entry => ({ entry, ...scorePlaybookEntry(entry, raw) }))
    .sort((a, b) => b.score - a.score);

  const best = ranked[0];
  const second = ranked[1];

  // Require a clear signal; otherwise ask the user to pick an exact issue instead of guessing
  if (!best || best.score < 4) {
    if (/\b(?:error|err|code|http)\s*(?:number\s*)?[:#-]?\s*\d{1,6}\b/i.test(raw)) {
      renderDecodedCard(UNKNOWN_PORTAL_ERROR_GUIDE, "keyword");
      return;
    }
    renderClarifierCard(raw, ranked.filter(result => result.score > 0).slice(0, 3).map(result => result.entry));
    return;
  }

  const isAmbiguous = second && second.score >= 4 && Math.abs(best.score - second.score) <= 2;
  renderDecodedCard(best.entry, best.matchedBy, isAmbiguous ? [second.entry] : []);
}

function renderClarifierCard(raw, suggestions) {
  const box = document.getElementById("error-decoder-result");
  if (!box) return;

  const isMr = decoderLang === "mr";
  showDecoderModal(box, `
    <div class="alert-warn stack-sm">
      <h3 id="decoder-dialog-title" class="section-title">${isMr ? "अचूक त्रुटी ओळखता आली नाही" : "Needs Clarification (No Blind Guess)"}</h3>
      <p style="margin:0;font-size:13px;">
        ${isMr
          ? suggestions.length
            ? `"${escapeHtml(raw)}" साठी थेट नियम सापडला नाही. खालीलपैकी योग्य पर्याय निवडा:`
            : `"${escapeHtml(raw)}" साठी जुळणारा नियम सापडला नाही. त्रुटीचा कोड किंवा पोर्टलवरील पूर्ण टिप्पणी जोडा.`
          : suggestions.length
            ? `No confident rule matched "${escapeHtml(raw)}". Pick the closest specific issue below or include the error code (e.g., 100, 910, NPCI, NCL):`
            : `No likely match was found for "${escapeHtml(raw)}". Try adding the exact error code or full portal remark.`}
      </p>
      <div class="btn-row">
        ${suggestions.map(s => `
          <button type="button" onclick="selectErrorPreset('${s.id}')" class="btn btn-amber btn-sm">
            ${s[decoderLang].title}
          </button>
        `).join("")}
      </div>
    </div>
  `);
}

function renderDecodedCard(entry, matchType = "exact", alternatives = []) {
  const box = document.getElementById("error-decoder-result");
  if (!box) return;
  const content = entry[decoderLang];
  const isMr = decoderLang === "mr";

  const matchLabel =
    matchType === "exact" ? (isMr ? "नियम जुळणी" : "Rule Match") :
    matchType === "phrase" ? (isMr ? "वाक्यांश जुळणी" : "Phrase Match") :
    matchType === "preset" ? (isMr ? "निवडलेला पर्याय" : "Selected Issue") :
    (isMr ? "कीवर्ड जुळणी" : "Keyword Match");

  showDecoderModal(box, `
    <div class="card stack-sm">
      <div class="audit-card-head">
        <h3 id="decoder-dialog-title" class="section-title">${content.title}</h3>
        <div class="badge-group">
          <span class="badge badge-ok">${matchLabel}</span>
          <span class="badge badge-info">${entry.category}</span>
        </div>
      </div>
      <p style="margin:0;font-size:14px;">${content.cause}</p>
      <div>
        <span class="audit-label">${isMr ? "पुढील पायऱ्या:" : "Next Steps:"}</span>
        <ol style="margin:6px 0 0;padding-left:20px;font-size:14px;">
          ${content.steps.map(s => `<li>${s}</li>`).join("")}
        </ol>
      </div>
      ${alternatives.length ? `
        <div class="ocr-preview">
          <span class="audit-label">${isMr ? "इतर शक्य कारणे:" : "Also Check If Unresolved:"}</span>
          <div class="btn-row" style="margin-top:8px;">
            ${alternatives.map(alt => `
              <button type="button" onclick="selectErrorPreset('${alt.id}')" class="btn btn-ghost-indigo btn-sm">
                ${alt[decoderLang].title}
              </button>
            `).join("")}
          </div>
        </div>
      ` : ""}
    </div>
  `);
}

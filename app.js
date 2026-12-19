// =========================================================
// 1. SCHEMES DATABASE (MODULE 1)
// =========================================================
const MAHADBT_SCHEMES = [
  {
    id: "ebc_shahu",
    name: "Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti Yojna (EBC)",
    department: "Directorate of Technical Education (DTE)",
    benefit: "50% Tuition Fee + 50% Exam Fee reimbursement",
    rules: {
      categories: ["OPEN", "SEBC", "EWS"],
      maxIncome: 800000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "domicile", name: "Maharashtra Domicile Certificate", rule: "Must be issued by Tehsildar/SDM. Leaving Certificate (LC) mentioning birthplace in MH also works." },
      { id: "income", name: "Annual Family Income Certificate", rule: "Must be valid for current financial year (under ₹8 Lakh) issued by Tehsildar." },
      { id: "cap", name: "CAP Allotment Letter", rule: "Must show Admission through Centralized Admission Process (CAP)." },
      { id: "marksheet10", name: "10th (SSC) Marksheet", rule: "Clear scan, < 256 KB PDF." },
      { id: "marksheet12", name: "12th (HSC) / Diploma Marksheet", rule: "Clear scan, < 256 KB PDF." },
      { id: "ration", name: "Ration Card / Undertaking (Max 2 Children)", rule: "Required if applying under EBC category to prove family beneficiary limit." }
    ],
    commonTraps: [
      "Management / Institute-level quota students are NOT eligible for EBC.",
      "Income certificate from Sarpanch/Talathi is rejected—must be Tehsildar signed."
    ]
  },
  {
    id: "obc_postmatric",
    name: "Post Matric Scholarship to OBC / VJNT / SBC Students",
    department: "OBC, SEBC, VJNT & SBC Welfare Department",
    benefit: "100% Tuition & Exam Fee (VJNT/SBC) or 50% Tuition Fee (OBC) + Maintenance Allowance",
    rules: {
      categories: ["OBC", "VJNT", "SBC"],
      maxIncome: 800000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Caste Certificate", rule: "Issued by Competent Authority in Maharashtra." },
      { id: "validity", name: "Caste Validity Certificate", rule: "Mandatory for professional courses (Engineering/Pharmacy/Medical). Receipt allowed only in 1st year." },
      { id: "ncl", name: "Non-Creamy Layer (NCL) Certificate", rule: "Must be valid up to 31st March of current academic year." },
      { id: "income", name: "Income Certificate (Tehsildar)", rule: "Under ₹8 Lakh per annum." },
      { id: "cap", name: "CAP Allotment Letter", rule: "Mandatory proof of CAP round admission." }
    ],
    commonTraps: [
      "Expired Non-Creamy Layer certificate is the #1 reason for 'Sent Back by Institute'.",
      "Name on Caste Certificate must match Aadhaar & 10th Marksheet."
    ]
  },
  {
    id: "sc_postmatric",
    name: "Government of India Post-Matric Scholarship (SC / ST)",
    department: "Social Justice and Special Assistance Department",
    benefit: "100% Tuition Fee, Exam Fee + Monthly Maintenance Allowance",
    rules: {
      categories: ["SC", "ST"],
      maxIncome: 250000,
      admissionTypes: ["CAP"],
      hostelRequired: false
    },
    documents: [
      { id: "caste", name: "Caste Certificate", rule: "Issued by Maharashtra Competent Authority." },
      { id: "validity", name: "Caste Validity Certificate", rule: "Mandatory for professional degree courses." },
      { id: "income", name: "Income Certificate (Tehsildar)", rule: "Under ₹2.5 Lakh for Post-Matric Scholarship (above ₹2.5L shifts to Freeship scheme)." },
      { id: "cap", name: "CAP Allotment Letter", rule: "Proof of CAP admission." }
    ],
    commonTraps: [
      "If family income is above ₹2.5 Lakh, select 'Tuition Fee & Exam Fee (Freeship)' instead of Post-Matric Scholarship."
    ]
  },
  {
    id: "panjabrao_hostel",
    name: "Dr. Panjabrao Deshmukh Vastigruh Nirvah Bhatta Yojna",
    department: "Directorate of Technical Education (DTE)",
    benefit: "Up to ₹30,000/year (Metro cities) or ₹20,000/year (Other cities) Hostel Allowance",
    rules: {
      categories: ["OPEN", "SEBC", "EWS", "OBC"],
      maxIncome: 800000,
      admissionTypes: ["CAP"],
      hostelRequired: true
    },
    documents: [
      { id: "hostel", name: "Hostel / PG Rent Agreement or Mess Receipt", rule: "Rector certificate (for college hostel) or Registered Rent Agreement (for private PG/room)." },
      { id: "alpabhudharak", name: "Alpa-Bhudharak (Marginal Farmer) / Registered Labour Cert", rule: "Gives higher priority/allowance if parents are marginal farmers or registered laborers." },
      { id: "income", name: "Income Certificate (Under ₹8 Lakh)", rule: "Must be valid for current financial year." }
    ],
    commonTraps: [
      "You MUST apply for EBC/Main Scholarship FIRST before applying for Panjabrao Hostel Allowance.",
      "Students living in their own hometown municipal limits cannot claim this."
    ]
  }
];

const SEBC_NCL_DOCUMENT = {
  id: "ncl",
  name: "Non-Creamy Layer (NCL) Certificate",
  rule: "Must be valid up to 31st March of current academic year."
};

function getRequiredDocuments(scheme, category) {
  if (category !== "SEBC" || scheme.documents.some(document => document.id === "ncl")) {
    return scheme.documents;
  }

  const incomeIndex = scheme.documents.findIndex(document => document.id === "income");
  const insertAt = incomeIndex === -1 ? scheme.documents.length : incomeIndex;
  return [
    ...scheme.documents.slice(0, insertAt),
    SEBC_NCL_DOCUMENT,
    ...scheme.documents.slice(insertAt)
  ];
}

// =========================================================
// 2. TAB SWITCHER & MODULE 1 LOGIC
// =========================================================
function switchTab(tabName) {
  closeDecoderResult();
  ["wizard", "doccheck", "errors"].forEach(id => {
    document.getElementById(`view-${id}`).classList.add("hidden");
    document.getElementById(`tab-${id}`).classList.remove("is-active");
  });

  document.getElementById(`view-${tabName}`).classList.remove("hidden");
  document.getElementById(`tab-${tabName}`).classList.add("is-active");

  if (tabName === "doccheck") {
    renderSyncedChecklist();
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

  const resultsBox = document.getElementById("wizard-results");
  resultsBox.classList.remove("hidden");
  localStorage.removeItem("matchedSchemes");
  localStorage.removeItem("matchedCategory");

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
    const incMatch = incomeRange.min <= scheme.rules.maxIncome;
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
  localStorage.setItem("matchedCategory", category);

  resultsBox.innerHTML = (incomeCapAmbiguous ? `
    <div class="alert-warn">
      <p>The selected income range includes amounts above one or more listed schemes' income caps. Your exact income may change these possible matches; verify the current official limit.</p>
    </div>
  ` : "") + matched.map(scheme => `
    <div class="card">
      <div class="scheme-head">
        <div>
          <span class="badge badge-warn">Possible Match — Verify Official Rules</span>
          <h3 class="card-title" style="margin-top:8px;">${scheme.name}</h3>
          <p class="card-subtitle">Department: <strong>${scheme.department}</strong></p>
        </div>
        <div class="scheme-benefit">Benefit: ${scheme.benefit}</div>
      </div>

      <div style="margin-top:14px;">
        <h4 class="audit-label">Required Documents &amp; MahaDBT Rules</h4>
        <ul class="checklist">
          ${getRequiredDocuments(scheme, category).map(doc => `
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
        <h4>Common Rejection Traps to Avoid</h4>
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

async function compressImageToCanvas(file, maxWidth, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = event => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve({ dataUrl, width, height });
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function processAndCompressFile() {
  const fileInput = document.getElementById("compress-file-input");
  const docType = document.getElementById("compress-doc-type").value;
  const resultBox = document.getElementById("compress-result-box");

  if (!fileInput.files || !fileInput.files[0]) {
    alert("Please select an image file (JPG or PNG) first.");
    return;
  }

  const file = fileInput.files[0];
  const originalSize = file.size;

  resultBox.classList.remove("hidden");
  resultBox.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600;color:#3730a3;">
      <span class="spinner"></span>
      Compressing ${escapeHtml(file.name)} (${formatBytes(originalSize)}) &amp; running OCR text scan...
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
      finalBytes = Math.round((res.dataUrl.length * 3) / 4);

      while (finalBytes > 19500 && quality > 0.15) {
        quality -= 0.1;
        maxW = Math.max(140, maxW - 30);
        res = await compressImageToCanvas(file, maxW, quality);
        finalBytes = Math.round((res.dataUrl.length * 3) / 4);
      }
      downloadUrl = res.dataUrl;
      downloadName = `${docType}_MahaDBT.jpg`;
    } else {
      const { jsPDF } = window.jspdf;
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

      downloadUrl = URL.createObjectURL(pdfBlob);
      downloadName = `${docType}_MahaDBT.pdf`;
    }

    let extractedText = "";
    let ocrNotice = "";
    if (docType !== "Applicant_Photo") {
      if (typeof Tesseract === "undefined") {
        ocrNotice = "OCR is unavailable; the file was compressed, but text was not checked.";
      } else {
        try {
        const ocrRes = await Tesseract.recognize(file, "eng");
        extractedText = (ocrRes.data.text || "").trim();
          if (!extractedText) {
            ocrNotice = "OCR did not detect readable text. Verify the document manually.";
          }
        } catch (err) {
          ocrNotice = `OCR could not run: ${err.message}`;
        }
      }
    }

    const savingsPct = Math.max(0, Math.round((1 - finalBytes / originalSize) * 100));
    const withinTargetSize = docType === "Applicant_Photo"
      ? (finalBytes >= 5 * 1024 && finalBytes <= 20 * 1024)
      : (finalBytes <= 256 * 1024);

    if (docType === "Income_Certificate" && extractedText) {
      const incomeMatch = extractedText.match(/(?:Rs\.?|INR|₹)\s*([0-9,]{5,8})/i);
      if (incomeMatch) {
        const cleanNum = parseInt(incomeMatch[1].replace(/,/g, ""), 10);
        if (!isNaN(cleanNum)) {
          document.getElementById("audit-income-amount").value = cleanNum;
        }
      }
    }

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
          <span class="audit-label">OCR Extracted Text Preview (Verify against fields below)</span>
          <pre>${escapeHtml(extractedText.slice(0, 500))}</pre>
        </div>
      ` : ""}
    `;
  } catch (err) {
    resultBox.innerHTML = `<p class="badge-error" style="padding:10px;border-radius:8px;">Error processing file: ${escapeHtml(err.message)}</p>`;
  }
}

// =========================================================
// 4. MODULE 2: CROSS-DOCUMENT AUDIT & DEMO PRESETS
// =========================================================
function markSource(slot, label) {
  const el = document.getElementById(`source-${slot}`);
  if (!el) return;
  el.textContent = label;
  el.className = label === "Demo Preset" ? "badge badge-info" : "badge badge-muted";
}

function loadDemoScenario(type) {
  const srcLabel = "Demo Preset";
  if (type === "trap") {
    document.getElementById("audit-aadhaar-name").value = "Shreyas J. Thorat";
    document.getElementById("audit-npci-status").value = "inactive";
    document.getElementById("audit-ssc-name").value = "Thorat Shreyas Jayant";
    document.getElementById("audit-domicile").value = "yes";
    document.getElementById("audit-income-auth").value = "talathi";
    document.getElementById("audit-income-amount").value = "185000";
    document.getElementById("audit-income-expiry").value = "2026-03-31";
    document.getElementById("audit-cap-name").value = "Shreyas Jayant Thorat";
    document.getElementById("audit-ncl-required").value = "yes";
    document.getElementById("audit-ncl-expiry").value = "2026-03-31";
  } else {
    document.getElementById("audit-aadhaar-name").value = "Shreyas Jayant Thorat";
    document.getElementById("audit-npci-status").value = "active";
    document.getElementById("audit-ssc-name").value = "Shreyas Jayant Thorat";
    document.getElementById("audit-domicile").value = "yes";
    document.getElementById("audit-income-auth").value = "tehsildar";
    document.getElementById("audit-income-amount").value = "185000";
    document.getElementById("audit-income-expiry").value = "2027-03-31";
    document.getElementById("audit-cap-name").value = "Shreyas Jayant Thorat";
    document.getElementById("audit-ncl-required").value = "yes";
    document.getElementById("audit-ncl-expiry").value = "2027-03-31";
  }
  markSource("aadhaar", srcLabel);
  markSource("ssc", srcLabel);
  markSource("cap", srcLabel);
  runCrossDocumentAudit();
}

function tokenizeName(name) {
  return name
    .toLowerCase()
    .replace(/\./g, " ")
    .replace(/[^a-z\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function hasInitialToken(name) {
  return tokenizeName(name).some(part => part.length === 1);
}

function compareNamePair(labelA, nameA, labelB, nameB) {
  if (!nameA || !nameB) return null;
  if (nameA.trim().toLowerCase() === nameB.trim().toLowerCase()) return { status: "match" };

  const tokensA = tokenizeName(nameA);
  const tokensB = tokenizeName(nameB);
  const sortedA = [...tokensA].sort().join(" ");
  const sortedB = [...tokensB].sort().join(" ");

  if (hasInitialToken(nameA) || hasInitialToken(nameB)) {
    return {
      status: "error",
      title: `Initial vs. Full Name Conflict (${labelA} vs. ${labelB})`,
      detail: `"${escapeHtml(nameA)}" vs. "${escapeHtml(nameB)}" uses a single-letter initial. Expanded full names across your records reduce institute send-backs.`
    };
  }

  if (sortedA === sortedB) {
    return {
      status: "warning",
      title: `Name Order Differs (${labelA} vs. ${labelB})`,
      detail: `"${escapeHtml(nameA)}" and "${escapeHtml(nameB)}" use the same words in a different order (e.g., surname first). Enter each field in the order requested on that form step.`
    };
  }

  return {
    status: "error",
    title: `Name / Spelling Mismatch (${labelA} vs. ${labelB})`,
    detail: `"${escapeHtml(nameA)}" does not match "${escapeHtml(nameB)}". Double-check spelling, middle names, and any typos against your physical documents.`
  };
}

function setStatusBadge(id, ok, label) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = label;
  el.className = ok ? "badge badge-ok" : "badge badge-error";
}

function setPendingBadge(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = "Needs Info";
  el.className = "badge badge-neutral";
}

function runCrossDocumentAudit() {
  const aadhaarName = document.getElementById("audit-aadhaar-name").value.trim();
  const npciStatus = document.getElementById("audit-npci-status").value;
  const sscName = document.getElementById("audit-ssc-name").value.trim();
  const domicile = document.getElementById("audit-domicile").value;
  const incomeAuth = document.getElementById("audit-income-auth").value;
  const incomeAmountRaw = document.getElementById("audit-income-amount").value.trim();
  const incomeAmount = incomeAmountRaw === "" ? NaN : Number(incomeAmountRaw);
  const incomeExpiry = document.getElementById("audit-income-expiry").value;
  const capName = document.getElementById("audit-cap-name").value.trim();
  const nclRequired = document.getElementById("audit-ncl-required").value;
  const nclExpiry = document.getElementById("audit-ncl-expiry").value;

  const missing = [];
  if (!aadhaarName) missing.push("Full name on Aadhaar");
  if (!sscName) missing.push("Full name on SSC marksheet");
  if (!capName) missing.push("Full name on CAP / caste certificate");
  if (npciStatus === "unknown") missing.push("NPCI seeding status checked on myAadhaar");
  if (!domicile) missing.push("Maharashtra domicile proof status");
  if (!incomeAuth) missing.push("Income certificate issuing authority");
  if (!incomeAmountRaw || !Number.isFinite(incomeAmount) || incomeAmount < 0) {
    missing.push("A valid annual family income");
  }
  if (!incomeExpiry) missing.push("Income certificate valid-until date");
  if (!nclRequired) missing.push("Whether your scheme requires an NCL certificate");
  if (nclRequired === "yes" && !nclExpiry) missing.push("NCL expiry date");

  const savedSchemes = JSON.parse(localStorage.getItem("matchedSchemes") || "[]");
  const selectedCategory = localStorage.getItem("matchedCategory");
  const nclRequiredByScheme = selectedCategory === "SEBC" ||
    savedSchemes.some(scheme => scheme.documents.some(document => document.id === "ncl"));

  const reportBox = document.getElementById("audit-report-box");
  reportBox.classList.remove("hidden");
  if (missing.length > 0) {
    setPendingBadge("badge-aadhaar");
    setPendingBadge("badge-ssc");
    setPendingBadge("badge-income");
    setPendingBadge("badge-cap");
    reportBox.innerHTML = `
      <div class="alert-warn">
        <h4 class="card-title">Complete the audit information first</h4>
        <p class="card-subtitle">These fields are needed before this self-check can assess the information:</p>
        <ul>${missing.map(field => `<li>${escapeHtml(field)}</li>`).join("")}</ul>
      </div>
    `;
    return;
  }

  const issues = [];
  const warnings = [];
  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().split("T")[0];

  const pairs = [
    compareNamePair("Aadhaar", aadhaarName, "10th Marksheet", sscName),
    compareNamePair("Aadhaar", aadhaarName, "CAP / Caste Cert", capName),
    compareNamePair("10th Marksheet", sscName, "CAP / Caste Cert", capName)
  ].filter(Boolean);

  let nameOk = true;
  pairs.forEach(res => {
    if (res.status === "error") {
      nameOk = false;
      issues.push({ title: res.title, detail: res.detail });
    } else if (res.status === "warning") {
      warnings.push({ title: res.title, detail: res.detail });
    }
  });

  const npciOk = npciStatus === "active";
  if (!npciOk) {
    issues.push({
      title: "Bank Account NPCI Aadhaar Seeding Not Verified",
      detail: "Linking Aadhaar to your bank passbook is NOT enough. Direct Benefit Transfer (DBT) fails unless NPCI Mapper status is ACTIVE on myAadhaar."
    });
  }
  setStatusBadge("badge-aadhaar", nameOk && npciOk, nameOk && npciOk ? "Ready" : "Action Needed");

  const domOk = domicile === "yes";
  if (!domOk) {
    issues.push({
      title: "Missing Maharashtra Domicile Proof",
      detail: "Upload either a Tehsildar Domicile Certificate OR your School Leaving Certificate (LC) clearly showing Place of Birth in Maharashtra."
    });
  }
  setStatusBadge("badge-ssc", domOk, domOk ? "Ready" : "Missing Domicile");

  let incomeOk = true;
  if (incomeAuth !== "tehsildar") {
    incomeOk = false;
    issues.push({
      title: "Invalid Income Certificate Issuing Authority",
      detail: "Certificates signed by Talathi, Sarpanch, or Gramsevak are automatically rejected. Obtain a barcode-enabled Income Certificate signed by Tehsildar / Naib Tehsildar."
    });
  }
  if (incomeExpiry && incomeExpiry < today) {
    incomeOk = false;
    issues.push({
      title: `Expired Income Certificate (Valid Upto: ${incomeExpiry})`,
      detail: "Your Income Certificate has expired for the current academic/financial year. Renew via Aaple Sarkar / MahaOnline before submitting."
    });
  }
  if (incomeAmount > 800000) {
    warnings.push({
      title: `Annual income is above ₹8,00,000 (₹${incomeAmount.toLocaleString("en-IN")})`,
      detail: "Income limits depend on the specific scheme. Check the current official limit for the scheme you selected; this generic self-check cannot determine eligibility."
    });
  }
  setStatusBadge("badge-income", incomeOk, incomeOk ? "Authority/Date OK" : "Check Authority/Date");

  let nclOk = true;
  if (nclRequired === "no" && nclRequiredByScheme) {
    nclOk = false;
    issues.push({
      title: "Missing Required Non-Creamy Layer (NCL) Certificate",
      detail: "The selected scheme requires an NCL certificate. Upload the required certificate and ensure it is valid for the current academic year."
    });
  } else if (nclRequired === "yes" && nclExpiry < today) {
    nclOk = false;
    issues.push({
      title: `Expired Non-Creamy Layer (NCL) Certificate (${nclExpiry})`,
      detail: "OBC / VJNT / SBC / SEBC applicants must upload a Non-Creamy Layer certificate valid through 31st March of the current academic year."
    });
  }
  setStatusBadge("badge-cap", nclOk && nameOk, nclOk && nameOk ? "Ready" : "Check NCL/Name");

  if (issues.length === 0 && warnings.length === 0) {
    reportBox.innerHTML = `
      <div class="alert-ok">
        <h4 class="card-title">No issues found in this self-check</h4>
        <p class="card-subtitle">This only checks the information you entered. It does not verify documents with MahaDBT or guarantee eligibility; confirm current requirements with the official scheme.</p>
      </div>
    `;
  } else {
    reportBox.innerHTML = `
      <div class="report-panel stack-sm">
        <div class="audit-card-head">
          <h4 class="card-title">${issues.length > 0 ? `Found ${issues.length} Potential Issue(s)` : `${warnings.length} Item(s) to Review`}</h4>
          <span class="badge ${issues.length > 0 ? "badge-error" : "badge-warn"}">${issues.length > 0 ? "Review Before Submitting" : "Review"}</span>
        </div>
        <div class="stack-sm">
          ${issues.map(item => `
            <div class="report-item">
              <strong>❌ ${item.title}</strong>
              <p class="card-subtitle">${item.detail}</p>
            </div>
          `).join("")}
          ${warnings.map(w => `
            <div class="report-item warn">
              <strong>⚠️ ${w.title}</strong>
              <p class="card-subtitle">${w.detail}</p>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }
}

function renderSyncedChecklist() {
  const container = document.getElementById("doccheck-checklist-container");
  const titleEl = document.getElementById("doccheck-scheme-title");
  const saved = JSON.parse(localStorage.getItem("matchedSchemes") || "[]");
  const selectedCategory = localStorage.getItem("matchedCategory");

  if (saved.length === 0) {
    titleEl.textContent = "Standard MahaDBT Document Verification";
    container.innerHTML = `
      <div class="banner-card" style="padding:0;border:0;box-shadow:none;">
        <div>
          <h3 class="section-title">No Scheme Selected Yet in Step 1</h3>
          <p class="card-subtitle">Go back to Tab 1 to match your exact scheme so your required document checklist syncs here automatically.</p>
        </div>
        <button type="button" onclick="switchTab('wizard')" class="btn btn-ghost-indigo btn-sm">
          ← Go to Scheme Finder
        </button>
      </div>
    `;
    return;
  }

  titleEl.textContent = `Pre-Flight Check for: ${saved.map(s => s.name).join(" + ")}`;
  container.innerHTML = `
    <h3 class="section-title" style="margin-bottom:12px;">Synced Required Documents from Step 1</h3>
    <div class="stack-sm">
      ${saved.map(scheme => `
        <div class="synced-group">
          <div class="eyebrow" style="margin-bottom:8px;">${scheme.name}</div>
          <div class="stack-sm">
            ${getRequiredDocuments(scheme, selectedCategory).map(d => `
              <div class="synced-row">
                <strong>${d.name}</strong>
                <span class="card-subtitle" style="margin:0;">${d.rule}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `).join("")}
    </div>
  `;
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
  const raw = (document.getElementById("error-remark-input")?.value || "").toLowerCase().trim();
  if (!raw) return;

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
    renderClarifierCard(raw, ranked.slice(0, 3).map(r => r.entry));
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
          ? `"${escapeHtml(raw)}" साठी थेट नियम सापडला नाही. खालीलपैकी योग्य पर्याय निवडा:`
          : `No confident rule matched "${escapeHtml(raw)}". Pick the closest specific issue below or include the error code (e.g., 100, 910, NPCI, NCL):`}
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
    matchType === "exact" ? (isMr ? "अचूक कोड/जुळणी" : "Exact Match") :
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

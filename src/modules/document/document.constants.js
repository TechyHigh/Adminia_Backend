// ==============================
// DOCUMENT TYPES
// ==============================

export const DOCUMENT_TYPES = {

    PHOTO: "PHOTO",

    SIGNATURE: "SIGNATURE",

    DOB_PROOF: "DOB_PROOF",

    ANTI_RAGGING_DECLARATION:
        "ANTI_RAGGING_DECLARATION",

    DOMICILE_DOCUMENT:
        "DOMICILE_DOCUMENT",

    FINAL_MARKSHEET:
        "FINAL_MARKSHEET",

};

// ==============================
// ALLOWED DOCUMENT TYPES
// ==============================

export const ALLOWED_DOCUMENT_TYPES =
    Object.values(DOCUMENT_TYPES);

// ==============================
// DOCUMENT STATUS
// ==============================

export const DOCUMENT_STATUS = {

    PENDING:
        "PENDING",

    VERIFIED:
        "VERIFIED",

    REJECTED:
        "REJECTED",

    CORRECTION_REQUIRED:
        "CORRECTION_REQUIRED",

};

// ==============================
// EDITABLE APPLICATION STATUS
// ==============================

export const EDITABLE_APPLICATION_STATUS = [

    "DRAFT",

    "NEEDS_CORRECTION",

];
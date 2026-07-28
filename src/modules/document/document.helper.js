import { DOCUMENT_STATUS } from "./document.constants.js";

export const buildDocumentSummary = (documents = []) => {

    return {

        total: documents.length,

        verified: documents.filter(
            doc => doc.status === DOCUMENT_STATUS.VERIFIED
        ).length,

        pending: documents.filter(
            doc => doc.status === DOCUMENT_STATUS.PENDING
        ).length,

        correctionRequired: documents.filter(
            doc => doc.status === DOCUMENT_STATUS.CORRECTION_REQUIRED
        ).length,

    };

};
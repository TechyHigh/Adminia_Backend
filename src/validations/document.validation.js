import { z }
    from "zod";

export const uploadDocumentSchema =
    z.object({

        type:
            z.string()
                .min(
                    1,
                    "Document type is required"
                ),
    });

export const rejectDocumentSchema =
    z.object({

        remark:
            z.string()
                .trim()
                .min(
                    3,
                    "Remark is required"
                ),
    });
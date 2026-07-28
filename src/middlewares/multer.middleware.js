import multer from "multer";
import path from "path";
import fs from "fs";

// ==========================
// UPLOAD DIRECTORY
// ==========================

const uploadPath =
    "uploads/documents";

if (
    !fs.existsSync(uploadPath)
) {

    fs.mkdirSync(
        uploadPath,
        { recursive: true }
    );
}

// ==========================
// STORAGE
// ==========================

const storage =
    multer.diskStorage({

        destination:
            (req, file, cb) => {

                cb(
                    null,
                    uploadPath
                );
            },

        filename:
            (req, file, cb) => {

                const uniqueName =
                    `${Date.now()}-${Math.round(
                        Math.random() * 1e9
                    )}${path.extname(
                        file.originalname
                    )}`;

                cb(
                    null,
                    uniqueName
                );
            },
    });

// ==========================
// FILE FILTER
// ==========================

const allowedMimeTypes = [
    "image/jpeg",
    "image/png",
    "application/pdf",
];

const fileFilter =
    (req, file, cb) => {

        if (
            !allowedMimeTypes.includes(
                file.mimetype
            )
        ) {

            return cb(
                new Error(
                    "Only JPG, PNG, PDF files are allowed"
                ),
                false
            );
        }

        cb(null, true);
    };

// ==========================
// MULTER INSTANCE
// ==========================

export const upload =
    multer({

        storage,

        fileFilter,

        limits: {
            fileSize:
                5 * 1024 * 1024,
        },
    });
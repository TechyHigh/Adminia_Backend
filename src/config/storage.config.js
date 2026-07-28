export const STORAGE_MODE =
    process.env.STORAGE_MODE || "normal";

export const isLocalOnly =
    STORAGE_MODE === "local_only";

export const isNormal =
    STORAGE_MODE === "normal";
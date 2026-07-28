import { errorResponse } from "../utils/response.js";

export const errorHandler = (
    error,
    req,
    res,
    next
) => {

    return errorResponse(res, {
        status: error.status || 500,
        message:
            error.message ||
            "Internal Server Error",
        errors:
            error.errors || [],
    });

};
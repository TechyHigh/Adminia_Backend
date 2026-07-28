export const successResponse = (
    res,
    {
        status = 200,
        message = "Success",
        data = null,
        meta = null,
    } = {}
) => {

    const response = {
        success: true,
        message,
    };

    if (data !== null) {
        response.data = data;
    }

    if (meta !== null) {
        response.meta = meta;
    }

    return res.status(status).json(response);
};

export const errorResponse = (
    res,
    {
        status = 500,
        message = "Internal Server Error",
        errors = [],
    } = {}
) => {

    return res.status(status).json({
        success: false,
        message,
        errors,
    });
};
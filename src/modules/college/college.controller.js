import { asyncHandler } from "../../utils/asyncHandler.js";
import { successResponse } from "../../utils/response.js";
import { registerCollegeService } from "./college.service.js";

export const registerCollege = asyncHandler(
  async (req, res) => {

    const result =
      await registerCollegeService(
        req.body,
        req.user.id
      );

    return successResponse(res, {
      status: 201,
      message: "College registered successfully",
      data: result,
    });

  }
);
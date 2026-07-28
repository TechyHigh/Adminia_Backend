import {
  getMyApplicationService,
  saveDraftService,
  submitApplicationService,
} from "./application.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { successResponse } from "../../utils/response.js";

// Get application
export const getMyApplication =
  asyncHandler(
    async (req, res) => {


      const result =
        await getMyApplicationService(
          req.user.id
        );

      return successResponse(res, {
        message: "Application fetched successfully",
        data: result,
      });
    }
  );

// Save draft
export const saveDraft =
  asyncHandler(
    async (req, res) => {


      const result =
        await saveDraftService(
          req.user.id,
          req.body
        );

      return successResponse(res, {
        message: "Draft saved successfully",
        data: result,
      });
    }
  );

// Submit application
export const submitApplication =
  asyncHandler(
    async (req, res) => {
      const result =
        await submitApplicationService(
          req.user.id
        );

      return successResponse(res, {
        message: "Application submitted",
        data: result,
      });
    }
  );
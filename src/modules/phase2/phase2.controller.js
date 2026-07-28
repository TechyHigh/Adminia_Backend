import { getMyPhase2Service, savePhase2DraftService, submitPhase2Service } from "./phase2.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { successResponse } from "../../utils/response.js";

// Get
export const getMyPhase2 =
    asyncHandler(
        async (req, res) => {

            const result =
                await getMyPhase2Service(
                    req.user.id
                );

            return successResponse(res, {
                message: "Phase 2 data fetched successfully",
                data: result,
            });

        }
    );

// Save Draft
export const savePhase2Draft =
    asyncHandler(
        async (req, res) => {

            const result =
                await savePhase2DraftService(
                    req.user.id,
                    req.body
                );

            return successResponse(res, {
                message: "Phase 2 draft saved",
                data: result,
            });
        }
    );

// Submit
export const submitPhase2 =
    asyncHandler(
        async (req, res) => {
            const result =
                await submitPhase2Service(
                    req.user.id
                );

            return successResponse(res, {
                message: "Phase 2 submitted",
                data: result,
            });

        }
    );

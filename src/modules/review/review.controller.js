import {
    getSubmittedApplicationsService,
    getSingleApplicationService,
    approveApplicationService,
    rejectApplicationService,
    requestCorrectionService,
} from "./review.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { successResponse } from "../../utils/response.js";

// ======================================
// GET APPLICATIONS
// ======================================

export const getSubmittedApplications =
    asyncHandler(
        async (req, res) => {

            const result =
                await getSubmittedApplicationsService(
                    req.user
                );

            return successResponse(res, {
                message: "Submitted applications fetched successfully",
                data: result,
            });
        }
    );

// ======================================
// GET SINGLE
// ======================================

export const getSingleApplication =
    asyncHandler(
        async (req, res) => {

            const result =
                await getSingleApplicationService(
                    req.params.id,
                    req.user
                );

            return successResponse(res, {
                message: "Application fetched successfully",
                data: result,
            });
        }
    );
// ======================================
// APPROVE
// ======================================

export const approveApplication =
    asyncHandler(
        async (req, res) => {
            const result =
                await approveApplicationService(
                    req.params.id,
                    req.user
                );

            return successResponse(res, {
                message: "Application approved",
                data: result,
            });
        }
    );

// ======================================
// REJECT
// ======================================

export const rejectApplication =
    asyncHandler(
        async (req, res) => {
            const result =
                await rejectApplicationService(
                    req.params.id,
                    req.user,
                    req.body.remarks
                );

            return successResponse(res, {
                message: "Application rejected",
                data: result,
            });
        }
    );

// ======================================
// CORRECTION
// ======================================

export const requestCorrection =
    asyncHandler(
        async (req, res) => {

            const result =
                await requestCorrectionService(
                    req.params.id,
                    req.user,
                    req.body.remarks
                );

            return successResponse(res, {
                message: "Correction requested",
                data: result,
            });
        }
    );
import express from "express";

import {
    getSubmittedApplications,
    getSingleApplication,
    approveApplication,
    rejectApplication,
    requestCorrection,
} from "./review.controller.js";

import {
    verifyToken,
} from "../../middlewares/auth.middleware.js";

import {
    allowRoles,
} from "../../middlewares/role.middleware.js";

const router = express.Router();

// College admin only
router.use(
    verifyToken,
    allowRoles("COLLEGE_ADMIN")
);

// Get all submitted applications
router.get(
    "/applications",
    getSubmittedApplications
);

// Get single application
router.get(
    "/applications/:id",
    getSingleApplication
);

// Approve
router.patch(
    "/applications/:id/approve",
    approveApplication
);

// Reject
router.patch(
    "/applications/:id/reject",
    rejectApplication
);

// Correction
router.patch(
    "/applications/:id/correction",
    requestCorrection
);

export default router;
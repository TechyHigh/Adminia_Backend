import express from "express";

import {
    getMyPhase2,
    savePhase2Draft,
    submitPhase2,
} from "./phase2.controller.js";

import {
    verifyToken,
} from "../../middlewares/auth.middleware.js";

import {
    allowRoles,
} from "../../middlewares/role.middleware.js";

const router = express.Router();

router.use(
    verifyToken,
    allowRoles("STUDENT")
);

router.get(
    "/me",
    getMyPhase2
);

router.patch(
    "/save-draft",
    savePhase2Draft
);

router.post(
    "/submit",
    submitPhase2
);

export default router;
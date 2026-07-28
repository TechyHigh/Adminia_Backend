
import express from "express";
import {getPhaseStatus,enablePhase1,disablePhase1,enablePhase2,disablePhase2,} from "./phase.controller.js";
import {verifyToken,} from "../../middlewares/auth.middleware.js";
import {allowRoles,} from "../../middlewares/role.middleware.js";

const router = express.Router();

// All routes protected
router.use(verifyToken,allowRoles("COLLEGE_ADMIN"));

// Get phase status
router.get("/status",getPhaseStatus);

// Phase 1
router.patch("/phase1/enable",enablePhase1);

router.patch("/phase1/disable",disablePhase1);

// Phase 2
router.patch("/phase2/enable",enablePhase2);

router.patch("/phase2/disable",disablePhase2);

export default router;
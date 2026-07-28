import express from "express";
import {getMyApplication,saveDraft,submitApplication,} from "./application.controller.js";
import {verifyToken,} from "../../middlewares/auth.middleware.js";
import {allowRoles,} from "../../middlewares/role.middleware.js";

const router = express.Router();

// Student only
router.use(verifyToken,allowRoles("STUDENT"));

// Get current application
router.get("/me",getMyApplication);

// Save draft
router.patch("/save-draft",saveDraft);

// Final submit
router.post("/submit",submitApplication);

export default router;
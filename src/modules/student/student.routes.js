import express from "express";
import {createStudent,} from "./student.controllers.js";
import {verifyToken,} from "../../middlewares/auth.middleware.js";
import {allowRoles,} from "../../middlewares/role.middleware.js";

const router = express.Router();

// Create student
router.post("/create",verifyToken,allowRoles("COLLEGE_ADMIN"),createStudent);

export default router;
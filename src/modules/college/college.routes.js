import express from "express";
import {registerCollege,} from "./college.controller.js";
import {verifyToken,} from "../../middlewares/auth.middleware.js";
import {allowRoles,} from "../../middlewares/role.middleware.js";

const router = express.Router();

router.post("/register",verifyToken,allowRoles("SUPER_ADMIN"),registerCollege);

export default router;
import bcrypt from "bcryptjs";
import { prisma } from "../../config/db.js";
import { generateToken } from "../../utils/jwt.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import {successResponse,errorResponse} from "../../utils/response.js";


export const loginSuperAdmin =
  asyncHandler(
    async (req, res) => {

      const { email, password } = req.body;

      // Check email
      if (
        email !== process.env.SUPER_ADMIN_EMAIL
      ) {
        return errorResponse(res, {
          status: 401,
          message: "Invalid credentials",
        });
      }

      // Compare hashed password
      const isMatch = await bcrypt.compare(
        password,
        process.env.SUPER_ADMIN_PASSWORD_HASH
      );

      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials",
        });
      }

      // Generate JWT
      const token = generateToken({
        id: "SUPER_ADMIN",
        role: "SUPER_ADMIN",
      });

      return successResponse(res, {
        message: "Login successful",
        data: {
          token,
        },
      });
    }
  );

//College Admin login

export const loginCollegeAdmin =
  asyncHandler(
    async (req, res) => {
      const { email, password } =
        req.body;

      // Find user
      const user =
        await prisma.user.findUnique({
          where: { email },
        });

      // Check user exists
      if (!user) {
        return errorResponse(res, {
          status: 401,
          message: "Invalid credentials",
        });
      }

      // Check role
      if (
        user.role !==
        "COLLEGE_ADMIN"
      ) {
        return errorResponse(res, {
          status: 403,
          message: "Access denied",
        });
      }

      // Compare password
      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message:
            "Invalid credentials",
        });
      }

      // Generate token
      const token = generateToken({
        id: user.id,

        role: user.role,

        collegeId:
          user.collegeId,
      });

      // Response
      return successResponse(res, {
        message: "College admin login successful",
        data: {
          token,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            collegeId: user.collegeId,
          },
        },
      });
    }
  );

export const loginStudent =
  asyncHandler(
    async (req, res) => {
      const { email, password } =
        req.body;

      // Find user
      const user =
        await prisma.user.findUnique({
          where: { email },

          include: {
            student: true,
          },
        });

      // Check user exists
      if (!user) {
        return errorResponse(res, {
          status: 401,
          message: "Invalid credentials",
        });
      }

      // Check role
      if (user.role !== "STUDENT") {
        return errorResponse(res, {
          status: 403,
          message: "Access denied",
        });
      }

      // Check active
      if (!user.isActive) {
        return errorResponse(res, {
          status: 403,
          message: "Account disabled",
        });
      }

      // Compare password
      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message:
            "Invalid credentials",
        });
      }

      // Generate token
      const token = generateToken({
        id: user.id,

        role: user.role,

        collegeId:
          user.collegeId,
      });

      // Response
      return successResponse(res, {
        message: "Student login successful",
        data: {
          token,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            collegeId: user.collegeId,
            student: user.student,
          },
        },
      });
    }
  );
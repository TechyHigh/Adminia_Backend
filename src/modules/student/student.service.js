import bcrypt from "bcryptjs";

import { prisma } from "../../config/db.js";

export const createStudentService =
  async (data, currentUser) => {

    const {
      fullName,
      guardianName,
      mobile,
      email,
      password,
      course,
      year,
    } = data;

    // Check existing email
    const existingUser =
      await prisma.user.findUnique({
        where: { email },
      });

    if (existingUser) {
      throw new Error(
        "Student email already exists"
      );
    }

    // Hash password
    const hashedPassword =
      await bcrypt.hash(password, 10);

    // Transaction
    const result =
      await prisma.$transaction(
        async (tx) => {

          // Create user
          const user =
            await tx.user.create({
              data: {
                name: fullName,

                email,

                password:
                  hashedPassword,

                role: "STUDENT",

                collegeId:
                  currentUser.collegeId,

                createdBy:
                  currentUser.id,

                canChangePassword:
                  false,
              },
            });

          // Create student
          const student =
            await tx.student.create({
              data: {
                fullName,

                guardianName,

                mobile,

                course,

                year,

                collegeId:
                  currentUser.collegeId,

                userId: user.id,
              },
            });

          // Activity log
          await tx.activityLog.create({
            data: {
              action:
                "STUDENT_CREATED",

              entity:
                "STUDENT",

              entityId:
                student.id,

              userId:
                currentUser.id,

              meta: {
                studentName:
                  fullName,
              },
            },
          });

          return {
            user: {
              id: user.id,
              name: user.name,
              email: user.email,
              role: user.role,
            },

            student,
          };
        }
      );

    return result;
  };
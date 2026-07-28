import { prisma } from "../../config/db.js";

// Get phase status
export const getPhaseStatusService =
  async (collegeId) => {

    let phaseSetting =
      await prisma.phaseSetting.findUnique({
        where: { collegeId },
      });

    // Create default settings if missing
    if (!phaseSetting) {

      phaseSetting =
        await prisma.phaseSetting.create({
          data: {
            collegeId,
          },
        });
    }

    return phaseSetting;
  };

// Update phase settings
export const updatePhaseService =
  async (collegeId, data) => {

    let phaseSetting =
      await prisma.phaseSetting.findUnique({
        where: { collegeId },
      });

    // Create if missing
    if (!phaseSetting) {

      phaseSetting =
        await prisma.phaseSetting.create({
          data: {
            collegeId,
            ...data,
          },
        });

      return phaseSetting;
    }

    // Update existing
    phaseSetting =
      await prisma.phaseSetting.update({
        where: { collegeId },

        data,
      });

    return phaseSetting;
  };
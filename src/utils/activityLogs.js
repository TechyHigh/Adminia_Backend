import { prisma }
    from "../config/db.js";

export const createActivityLog =
    async ({
        action,
        description,
        userId = null,
        entity,
        entityId = null,
        meta = null,
    }) => {

        try {

            await prisma.activityLog.create({
                data: {
                    action,
                    description,
                    userId,
                    entity,
                    entityId,
                    meta,
                },
            });

        } catch (error) {

            console.error(
                "Activity log failed:",
                error.message
            );
        }
    };
import { prisma } from "../config/db.js";

export const createAuditLog = async ({
    action,
    module,

    entity,
    entityId,

    user = null,

    oldData = null,
    newData = null,

    description = null,

    success = true,

    requestContext = null,
}) => {
    try {
        await prisma.auditLog.create({
            data: {
                action,
                module,

                entity,
                entityId,

                userId: user?.id ?? null,
                role: user?.role ?? null,
                collegeId: user?.collegeId ?? null,

                oldData,
                newData,

                description,

                success,

                ipAddress: requestContext?.ipAddress ?? null,

                userAgent: requestContext?.userAgent ?? null,

                requestMethod: requestContext?.method ?? null,

                requestPath: requestContext?.path ?? null,
            },
        });
    } catch (error) {

            console.error("========== AUDIT LOG ERROR ==========");

            console.error("Action:", action);

            console.error("Module:", module);

            console.error("Entity:", entity);

            console.error("Entity ID:", entityId);

            console.error(error);

            console.error("====================================");
        }   
    };
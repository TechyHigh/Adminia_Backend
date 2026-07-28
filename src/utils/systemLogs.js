import { createActivityLog } from "./activityLogs.js";
import { createAuditLog } from "./auditLogs.js";

export const createSystemLog = async ({
    activity = null,
    audit = null,
}) => {

    const tasks = [];

    if (activity) {
        tasks.push(createActivityLog(activity));
    }

    if (audit) {
        tasks.push(createAuditLog(audit));
    }

    if (!tasks.length) {
        return;
    }

    const results = await Promise.allSettled(tasks);

    for (const result of results) {
        if (result.status === "rejected") {
            // Replace with logger.error(...) once a logger is added
            console.error("System log failed:", result.reason);
        }
    }

};
const requiredEnvVars = [
    "DATABASE_URL",
    "JWT_SECRET",
    "SUPER_ADMIN_EMAIL",
    "SUPER_ADMIN_PASSWORD_HASH",
];

for (
    const key
    of requiredEnvVars
) {

    if (!process.env[key]) {

        console.error(
            `Missing environment variable: ${key}`
        );

        process.exit(1);
    }
}
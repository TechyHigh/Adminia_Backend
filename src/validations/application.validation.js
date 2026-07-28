export const validatePhase1Submission =
    (formData) => {

        const errors = [];

        // ====================================
        // ADMISSION DETAILS
        // ====================================

        const admission =
            formData?.phase1
                ?.admissionDetails;

        if (!admission?.session) {
            errors.push(
                "Session is required"
            );
        }

        if (!admission?.collegeDistrict) {
            errors.push(
                "College district is required"
            );
        }

        if (!admission?.collegeName) {
            errors.push(
                "College name is required"
            );
        }

        if (!admission?.courseUnderBy) {
            errors.push(
                "Course under by is required"
            );
        }

        if (!admission?.admissionType) {
            errors.push(
                "Admission type is required"
            );
        }

        if (!admission?.admissionCategory) {
            errors.push(
                "Admission category is required"
            );
        }

        if (!admission?.entranceTest) {
            errors.push(
                "Entrance test is required"
            );
        }

        if (!admission?.course) {
            errors.push(
                "Course is required"
            );
        }

        if (!admission?.stream) {
            errors.push(
                "Stream is required"
            );
        }

        if (!admission?.entranceRollNo) {
            errors.push(
                "Entrance roll number is required"
            );
        }

        if (!admission?.entranceRank) {
            errors.push(
                "Entrance rank is required"
            );
        }

        // ====================================
        // PERSONAL INFORMATION
        // ====================================

        const personal =
            formData?.phase1
                ?.personalInformation;

        if (!personal?.studentName) {
            errors.push(
                "Student name is required"
            );
        }

        if (!personal?.sex) {
            errors.push(
                "Sex is required"
            );
        }

        if (!personal?.dob) {
            errors.push(
                "Date of birth is required"
            );
        }

        if (!personal?.mobile) {
            errors.push(
                "Mobile number is required"
            );
        }

        if (
            personal?.mobile &&
            !/^[0-9]{10}$/.test(
                personal.mobile
            )
        ) {
            errors.push(
                "Invalid mobile number"
            );
        }

        if (!personal?.email) {
            errors.push(
                "Email is required"
            );
        }

        if (
            personal?.email &&
            !/^\S+@\S+\.\S+$/.test(
                personal.email
            )
        ) {
            errors.push(
                "Invalid email address"
            );
        }

        if (!personal?.fatherName) {
            errors.push(
                "Father's name is required"
            );
        }

        if (!personal?.motherName) {
            errors.push(
                "Mother's name is required"
            );
        }

        // ====================================
        // IDENTITY & CITIZENSHIP
        // ====================================

        const identity =
            formData?.phase1
                ?.identityCitizenship;

        if (!identity?.residentialStatus) {
            errors.push(
                "Residential status is required"
            );
        }

        if (!identity?.country) {
            errors.push(
                "Country is required"
            );
        }

        if (!identity?.nationality) {
            errors.push(
                "Nationality is required"
            );
        }

        if (!identity?.abcId) {
            errors.push(
                "ABC / APAAR ID is required"
            );
        }

        if (!identity?.aadhaarNumber) {
            errors.push(
                "Aadhaar number is required"
            );
        }

        if (
            identity?.aadhaarNumber &&
            !/^[0-9]{12}$/.test(
                identity.aadhaarNumber
            )
        ) {
            errors.push(
                "Invalid Aadhaar number"
            );
        }

        return errors;
    };
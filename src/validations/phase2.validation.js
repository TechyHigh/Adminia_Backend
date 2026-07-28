export const validatePhase2Submission = (formData) => {

    const errors = [];

    const phase2 = formData?.phase2 || {};

    console.log("========== PHASE 2 ==========");
    console.dir(phase2, { depth: null });

    console.log("========== GUARDIAN ==========");
    console.dir(phase2.guardianDetails, { depth: null });

    console.log("========== CONTACT ==========");
    console.dir(phase2.contactDetails, { depth: null });

    const personal =
        phase2.personalInformation || {};

    const guardian =
        phase2.guardianDetails || {};

    const contact =
        phase2.contactDetails || {};

    const education =
        phase2.educationalDetails || {};

    const identity =
        phase2.identityCitizenship || {};

    const additional =
        phase2.studentAdditionalInfo || {};

    // ========= PERSONAL =========

    if (!personal.studentName)
        errors.push("Student name is required");

    if (!personal.fatherName)
        errors.push("Father name is required");

    if (!personal.motherName)
        errors.push("Mother name is required");

    if (!personal.dob)
        errors.push("DOB is required");

    if (!personal.sex)
        errors.push("Sex is required");

    if (!personal.category)
        errors.push("Category is required");

    if (!personal.religion)
        errors.push("Religion is required");

    if (!personal.bloodGroup)
        errors.push("Blood group is required");


    // ========= GUARDIAN =========

    if (!guardian.guardianName)
        errors.push("Guardian name is required");

    if (!guardian.relationWithStudent)
        errors.push("Relation with student is required");

    if (!guardian.contactNo)
        errors.push("Guardian contact is required");

    if (!guardian.guardianAddress)
        errors.push("Guardian address is required");


    // ========= CONTACT =========

    if (!contact.studentAddress)
        errors.push("Student address is required");

    if (!contact.state)
        errors.push("State is required");

    if (!contact.district)
        errors.push("District is required");

    if (!contact.pinCode)
        errors.push("PIN code is required");

    if (!contact.domicileType)
        errors.push("Domicile type is required");


    // ========= EDUCATION =========

    if (!education.examinationType)
        errors.push("Examination type is required");

    if (!education.examinationName)
        errors.push("Examination name is required");

    if (!education.boardCouncil)
        errors.push("Board/Council is required");

    if (!education.registrationNo)
        errors.push("Registration number is required");

    if (!education.passingYear)
        errors.push("Passing year is required");

    if (!education.marksObtained)
        errors.push("Marks obtained is required");

    if (!education.division)
        errors.push("Division is required");


    // ========= IDENTITY =========

    if (!identity.nationality)
        errors.push("Nationality is required");

    if (!identity.country)
        errors.push("Country is required");


    return errors;

};
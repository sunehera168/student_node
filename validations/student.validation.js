const { body } = require("express-validator");

const createStudentValidation = [
    body("name")
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ max: 100 })
        .withMessage("Name cannot exceed 100 characters"),

    body("email")
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Invalid email address"),

    body("phone")
        .optional()
        .isLength({ min: 11, max: 11 })
        .withMessage("Phone must be 11 digits"),

    body("date_of_birth")
        .optional()
        .isISO8601()
        .withMessage("Invalid date format"),

    body("address")
        .optional()
];

module.exports = {
    createStudentValidation
};


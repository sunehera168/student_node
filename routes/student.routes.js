const express = require("express");

const router = express.Router();


const {

    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent

} = require("../controllers/student.controller");


const validate = require("../middleware/validation");


const {

    createStudentValidation

} = require("../validations/student.validation");



// Create stu
router.post(
    "/students",
    createStudentValidation,
    validate,
    createStudent
);



// Get all stu
router.get(
    "/students",
    getAllStudents
);

// Get single stu

router.get(
    "/students/:id",
    getStudentById
);



// Update

router.put(
    "/students/:id",
    updateStudent
);



// Delete

router.delete(
    "/students/:id",
    deleteStudent
);


module.exports = router;



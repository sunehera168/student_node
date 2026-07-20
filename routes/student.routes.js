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

/**
 * @swagger
 * /api/students:
 *   post:
 *     summary: Create a new student
 *     tags:
 *       - Students
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - phone
 *             properties:
 *               name:
 *                 type: string
 *                 example: Sune Hera
 *               email:
 *                 type: string
 *                 example: sunehera02@gmail.com
 *               phone:
 *                 type: string
 *                 example: "01878330000"
 *               date_of_birth:
 *                 type: string
 *                 example: "2001-08-10"
 *               address:
 *                 type: string
 *                 example: Dhaka
 *     responses:
 *       201:
 *         description: Student created successfully
 *       400:
 *         description: Validation error
 */
router.post(
    "/students",
    createStudentValidation,
    validate,
    createStudent
);



// Get all stu
// Get all students

/**
 * @swagger
 * /api/students:
 *   get:
 *     summary: Get all students with pagination and search
 *     tags:
 *       - Students
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Page number
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         description: Number of students per page
 *
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: Sune
 *         description: Search student by name or email
 *
 *     responses:
 *       200:
 *         description: Students retrieved successfully
 *
 *       500:
 *         description: Server error
 */
router.get(
    "/students",
    getAllStudents
);

// Get single stu


/**
 * @swagger
 * /api/students/{id}:
 *   get:
 *     summary: Get a student by ID
 *     tags:
 *       - Students
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Student ID
 *
 *     responses:
 *       200:
 *         description: Student found successfully
 *
 *       404:
 *         description: Student not found
 *
 *       500:
 *         description: Server error
 */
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



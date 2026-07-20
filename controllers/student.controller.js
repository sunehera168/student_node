const Student = require("../models/student.model");
const { Op } = require("sequelize");


// Create Student
const createStudent = async (req, res) => {
    try {

        const student = await Student.create(req.body);

        res.status(201).json({
            status: "success",
            message: "Student created successfully",
            data: student
        });

    } catch (error) {

        res.status(500).json({
            status: "error",
            message: error.message,
            data: null
        });

    }
};



// Get all students
const getAllStudents = async (req, res) => {

    try {

        // Pagination
        const page = Number(req.query.page) || 1;
        const limit = 10;

        const offset = (page - 1) * limit;


        // Search
        const search = req.query.search || "";


        const students = await Student.findAndCountAll({

            where: {

                [Op.or]: [

                    {
                        name: { [Op.like]: `%${search}%` }
                    },

                    {
                        email: {[Op.like]: `%${search}%` }
                    }

                ]

            },


            limit: limit,
            offset: offset

        });


        res.status(200).json({

            status: "success",

            message: "Students retrieved successfully",

            data: students.rows,


            pagination: {

                totalStudents: students.count,
                currentPage: page,
                totalPages: Math.ceil(students.count / limit ),
                perPage: limit

            }

        });


    } catch(error) {


        res.status(500).json({

            status:"error",
            message:error.message,
            data:null

        });

    }

};



// Get stu by id
const getStudentById = async (req, res) => {

    try {

        const student = await Student.findByPk(req.params.id);

        if (!student) {

            return res.status(404).json({

                status: "error",
                message: "Student not found",
                data: null

            });

        }


        res.status(200).json({

            status: "success",
            message: "Student found successfully",
            data: student

        });


    } catch(error) {


        res.status(500).json({

            status:"error",
            message:error.message,
            data:null

        });

    }

};



// Update student
const updateStudent = async (req, res) => {

    try {

        
        const student = await Student.findByPk(req.params.id);



        if (!student) {

            return res.status(404).json({

                status:"error",
                message:"Student not found",
                data:null

            });

        }



        await student.update(req.body);



        res.status(200).json({

            status:"success",
            message:"Student updated successfully",
            data:student

        });



    } catch(error) {


        res.status(500).json({

            status:"error",
            message:error.message,
            data:null

        });

    }

};




// Delete student
const deleteStudent = async (req,res)=>{


    try{


        const student = await Student.findByPk(req.params.id);

        if(!student){
            return res.status(404).json({

                status:"error",
                message:"Student not found",
                data:null

            });

        }



        await student.destroy();

        res.status(200).json({

            status:"success",
            message:"Student deleted successfully",
            data:null

        });



    }catch(error){


        res.status(500).json({
            status:"error",
            message:error.message,
            data:null

        });

    }

};



module.exports = {

    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent

};








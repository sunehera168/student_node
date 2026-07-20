const swaggerJsdoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Student Management API",
            version: "1.0.0",
            description: "REST API for Student Management System"
        }
    },

    apis: ["./routes/*.js"]
};
const specs = swaggerJsdoc(options);
module.exports = specs;
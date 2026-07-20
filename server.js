const express = require("express");
const dotenv = require("dotenv");
const sequelize = require("./config/database");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

dotenv.config();

// Import Student model

require("./models/student.model");
const app = express();
app.use(express.json());

const studentRoutes = require("./routes/student.routes");
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api", studentRoutes);
app.get("/", (req, res) => {
    res.json({
        status: "success",
        message: "Student Registration API is Running!"
    });
});



// Create database and tables automatically

sequelize.sync()
    .then(() => {
        console.log("Database connected successfully.");
        console.log("Students table created successfully.");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Database connection failed:", err);
    });


















   
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Student = sequelize.define(
    "Student",
    {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },

        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },

        phone: {
            type: DataTypes.STRING(11),
            allowNull: true,
        },

        date_of_birth: {
            type: DataTypes.DATEONLY,
            allowNull: true,
        },

        address: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
    },
    {
        tableName: "students",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at",
    }
);

module.exports = Student;



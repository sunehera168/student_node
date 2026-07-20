const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: "./student.db",
    logging: false
});

module.exports = sequelize;


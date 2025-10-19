const { DataTypes } = require('sequelize');
const { connection } = require('../config.db');

const Category = connection.define('Category', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    tableName: 'categories',
    timestamps: false
});

module.exports = Category;

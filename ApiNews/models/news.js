const { DataTypes } = require('sequelize');
const { connection } = require('../config.db');

const News = connection.define('News', {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    publication_date: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'news',
    timestamps: false
});

module.exports = News;

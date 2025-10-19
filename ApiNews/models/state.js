const { DataTypes } = require('sequelize');
const { connection } = require('../config.db');

const State = connection.define('State', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    tableName: 'states',
    timestamps: false
});

module.exports = State;

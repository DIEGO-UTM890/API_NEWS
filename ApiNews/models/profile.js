const { DataTypes } = require('sequelize');
const { connection } = require('../config.db');

const Profile = connection.define('Profile', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
}, {
    tableName: 'profiles',
    timestamps: false
});

module.exports = Profile;

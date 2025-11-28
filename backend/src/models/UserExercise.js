const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const User = require('./User');
const {Exercise} = require('./Exercise');

const UserExercise = sequelize.define('UserExercise', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  day: { type: DataTypes.ENUM('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'), allowNull: false },
});

User.belongsToMany(Exercise, { through: UserExercise });
Exercise.belongsToMany(User, { through: UserExercise });

module.exports = UserExercise;
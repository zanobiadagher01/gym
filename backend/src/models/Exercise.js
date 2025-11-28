const { DataTypes } = require('sequelize');
const sequelize = require('../db');




const Exercise = sequelize.define('Exercise', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  imageUrl: { type: DataTypes.STRING },
});




// EXPORT BOTH
module.exports = { Exercise };

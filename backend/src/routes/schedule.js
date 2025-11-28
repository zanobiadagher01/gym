const express = require('express');
const {authMiddleware: auth} = require('../middleware/auth');
const User = require('../models/User');
const Exercise = require('../models/Exercise');
const sequelize = require('../db');

const router = express.Router();

// add exercise for a day
router.post('/', auth, async (req,res)=>{
  // body: { exerciseId, day }
  const userId = req.user.id;
  const { exerciseId, day } = req.body;

  const ex = await Exercise.findByPk(exerciseId);
  if (!ex) return res.status(404).json({ message: 'Exercise not found' });

  const UserExercise = sequelize.models.UserExercise;
  const ue = await UserExercise.create({ UserId: userId, ExerciseId: exerciseId, day });
  res.json(ue);
});

// get schedule for user (optionally for a day)
router.get('/', auth, async (req,res)=>{
  const userId = req.user.id;
  const { day } = req.query; // optional
  const UserExercise = sequelize.models.UserExercise;

  const where = { UserId: userId };
  if (day) where.day = day;

  const items = await UserExercise.findAll({ where, include: Exercise });
  res.json(items);
});

module.exports = router;
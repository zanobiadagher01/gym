const express = require('express');
const Exercise = require('../models/Exercise');
const {authMiddleware}= require('../middleware/auth');

const router = express.Router();


router.get('/', async (req,res)=>{
  const exercises = await Exercise.findAll();
  res.json(exercises);
});


router.get('/:id', async (req,res)=>{
  const ex = await Exercise.findByPk(req.params.id);
  if (!ex) return res.status(404).json({ message: 'Not found' });
  res.json(ex);
});


router.post('/', authMiddleware, async (req,res)=>{
  const { name, description, imageUrl } = req.body;
  const ex = await Exercise.create({ name, description, imageUrl });
  res.json(ex);
});


router.put('/:id', authMiddleware, async (req,res)=>{
  const ex = await Exercise.findByPk(req.params.id);
  if (!ex) return res.status(404).json({ message: 'Not found' });
  await ex.update(req.body);
  res.json(ex);
});


router.delete('/:id', authMiddleware, async (req,res)=>{
  const ex = await Exercise.findByPk(req.params.id);
  if (!ex) return res.status(404).json({ message: 'Not found' });
  await ex.destroy();
  res.json({ message: 'Deleted' });
});

module.exports = router;
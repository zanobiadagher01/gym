const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./db');
const User = require('./models/User');
const Exercise = require('./models/Exercise');
require('./models/UserExercise'); // registers association model

const authRoutes = require('./routes/auth');
const exercisesRoutes = require('./routes/exercises');
const scheduleRoutes = require('./routes/schedule');

const app = express();
app.use((req, res, next) => {
  console.log('hello from server')
  return next();
}
)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, 
  })
);
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/exercises', exercisesRoutes);
app.use('/api/schedule', scheduleRoutes);

app.get('/', (req,res)=> res.status(200).json({
  message: "herere"
})
)

const PORT = process.env.PORT || 4000;

(async ()=>{
  try {
    console.log('Server on',process.env.PORT ,  process.env.DB_NAME )
    await sequelize.sync({ alter: true }); // development convenience
    // await sequelize.sync({ force: true }); // drops table then recreates fresh
    await sequelize.sync(); // drops table then recreates fresh

    console.log('DB synced');
    app.listen(4000, ()=> console.log('Server on',process.env.PORT ,  process.env.DB_NAME ));
  } catch (err) {
    console.error(err);
  }
})();
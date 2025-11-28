const User=require('./User');
const Exercise=require('./Exercise');
const UserExercise=require('./UserExercise');

User.belongsToMany(Exercise, { through: UserExercise });
Exercise.belongsToMany(User, { through: UserExercise });


module.exports={
    User,
    Exercise,
    UserExercise
}
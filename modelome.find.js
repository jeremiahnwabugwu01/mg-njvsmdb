const food = 'burrito';

Person.findOne({ favoriteFoods: food }, function(err, person) {
  if (err) return console.error(err);
  console.log('Person who likes burrito:', person);
});

// Async/await
const person = await Person.findOne({ favoriteFoods: food });
Person.find({ favoriteFoods: 'burritos' })
  .sort({ name: 1 })          // ascending order by name
  .limit(2)                   // limit to 2 results
  .select('-age')             // exclude the age field (hide)
  .exec(function(err, people) {
    if (err) return console.error(err);
    console.log('People who like burritos:', people);
  });

// Async/await
const people = await Person.find({ favoriteFoods: 'burritos' })
  .sort({ name: 1 })
  .limit(2)
  .select('-age')
  .exec();
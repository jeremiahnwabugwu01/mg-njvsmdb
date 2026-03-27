const personName = 'Alice';

Person.find({ name: personName }, function(err, people) {
  if (err) return console.error(err);
  console.log('People named Alice:', people);
});

// Or using async/await
const people = await Person.find({ name: personName });
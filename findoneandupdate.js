const personName = 'John Doe';

Person.findOneAndUpdate(
  { name: personName },
  { age: 20 },
  { new: true },   // return the updated document
  function(err, updatedPerson) {
    if (err) return console.error(err);
    console.log('Updated person:', updatedPerson);
  }
);

// Async/await
const updated = await Person.findOneAndUpdate(
  { name: personName },
  { age: 20 },
  { new: true }
);
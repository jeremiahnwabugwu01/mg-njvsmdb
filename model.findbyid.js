const personId = '60d5f9f8b8e5a72c8c8b4567'; // example ID

Person.findById(personId, function(err, person) {
  if (err) return console.error(err);
  console.log('Found by ID:', person);
});

// Async/await
const person = await Person.findById(personId);
const personId = '60d5f9f8b8e5a72c8c8b4567';

Person.findByIdAndRemove(personId, function(err, removedPerson) {
  if (err) return console.error(err);
  console.log('Removed person:', removedPerson);
});

// Async/await
const removed = await Person.findByIdAndRemove(personId);
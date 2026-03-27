const personId = '60d5f9f8b8e5a72c8c8b4567';

Person.findById(personId, function(err, person) {
  if (err) return console.error(err);
  
  // Add hamburger to the array
  person.favoriteFoods.push('hamburger');
  
  // If favoriteFoods is not explicitly typed as [String] in the schema,
  // you may need to mark it as modified:
  // person.markModified('favoriteFoods');
  
  person.save(function(err, updatedPerson) {
    if (err) return console.error(err);
    console.log('Updated person:', updatedPerson);
  });
});

// Async/await version
async function updateFavoriteFoods(personId) {
  try {
    const person = await Person.findById(personId);
    person.favoriteFoods.push('hamburger');
    const updated = await person.save();
    console.log(updated);
  } catch (err) {
    console.error(err);
  }
}
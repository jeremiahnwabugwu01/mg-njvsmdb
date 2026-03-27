// Using callback
const person = new Person({
  name: 'John Doe',
  age: 30,
  favoriteFoods: ['pizza', 'sushi']
});

person.save(function(err, data) {
  if (err) return console.error(err);
  console.log('Saved:', data);
});

// Using async/await (modern approach)
async function createPerson() {
  try {
    const person = new Person({ name: 'Jane', age: 25, favoriteFoods: ['tacos'] });
    const saved = await person.save();
    console.log(saved);
  } catch (err) {
    console.error(err);
  }
}
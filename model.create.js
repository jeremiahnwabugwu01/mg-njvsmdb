const arrayOfPeople = [
  { name: 'Alice', age: 28, favoriteFoods: ['pasta', 'ice cream'] },
  { name: 'Bob', age: 32, favoriteFoods: ['steak', 'fries'] },
  { name: 'Charlie', age: 22, favoriteFoods: ['burrito', 'salad'] }
];

Person.create(arrayOfPeople, function(err, people) {
  if (err) return console.error(err);
  console.log('Created many:', people);
});

// Async/await version
async function createMany() {
  try {
    const people = await Person.create(arrayOfPeople);
    console.log(people);
  } catch (err) {
    console.error(err);
  }
}
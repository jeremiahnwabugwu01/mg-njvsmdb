const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]   // array of strings
});

// Create the model
const Person = mongoose.model('Person', personSchema);
name: { type: String, required: true, unique: true },
age: { type: Number, min: 0 },
favoriteFoods: { type: [String], default: [] }
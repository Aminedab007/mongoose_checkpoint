/**
 * ==========================================
 * MONGOOSE CHECKPOINT - 
 * ==========================================
 * Objectif:
 * - Se connecter à MongoDB Atlas (URI dans .env)
 * - Créer un modèle Person (name required, age, favoriteFoods [String])
 * - Implémenter toutes les fonctions demandées (CRUD + query chain)
 *
 
 */

require("dotenv").config();
const mongoose = require("mongoose");

// ✅ URI Atlas dans .env (avec guillemets)
const MONGO_URI = process.env.MONGO_URI;

/**
 * ✅ Connexion MongoDB
 * Note:
 * - Les options useNewUrlParser/useUnifiedTopology sont obsolètes
 *   dans les versions récentes du driver, et provoquent une erreur.
 * - L’important pour le checkpoint est: se connecter avec succès.
 */
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

/**
 * ==========================================
 * Person Schema + Model (prototype demandé)
 * ==========================================
 * name: string [required]
 * age: number
 * favoriteFoods: array of strings
 */
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // obligatoire
  age: Number, // optionnel
  favoriteFoods: [String], // IMPORTANT: tableau de strings
});

const Person = mongoose.model("Person", personSchema);

/**
 * ==========================================
 * 1) Create and Save a Record
 * ==========================================
 * - Crée une instance Person
 * - Sauvegarde avec document.save(callback)
 */
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "Amine",
    age: 25,
    favoriteFoods: ["couscous", "pizza"],
  });

  person.save((err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/**
 * ==========================================
 * 2) Create Many Records with Model.create()
 * ==========================================
 * - Prend arrayOfPeople (tableau d'objets)
 * - Sauvegarde tout d'un coup
 */
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/**
 * ==========================================
 * 3) Find all people with a given name
 * ==========================================
 * - Model.find() retourne un tableau
 */
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/**
 * ==========================================
 * 4) Find one person by favorite food
 * ==========================================
 * - findOne retourne un seul document (ou null)
 */
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/**
 * ==========================================
 * 5) Find person by _id
 * ==========================================
 */
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/**
 * ==========================================
 * 6) Classic Update: find -> edit -> save
 * ==========================================
 * - Trouver par id
 * - Ajouter "hamburger" à favoriteFoods
 * - Sauvegarder
 */
const findEditThenSave = (personId, done) => {
  const foodToAdd = "hamburger";

  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    if (!person) return done(null, null);

    person.favoriteFoods.push(foodToAdd);

    person.save((saveErr, updatedPerson) => {
      if (saveErr) return done(saveErr);
      return done(null, updatedPerson);
    });
  });
};

/**
 * ==========================================
 * 7) New Update: findOneAndUpdate
 * ==========================================
 * - Trouver par name
 * - Mettre age = 20
 * - Retourner le document mis à jour via { new: true }
 */
const findAndUpdate = (personName, done) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    (err, data) => {
      if (err) return done(err);
      return done(null, data);
    }
  );
};

/**
 * ==========================================
 * 8) Delete one by id (findByIdAndRemove)
 * ==========================================
 */
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/**
 * ==========================================
 * 9) Delete many people named "Mary"
 * ==========================================
 * - L’énoncé demande Model.remove()
 * - remove() renvoie un résultat (pas les docs)
 */
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return done(err);
    return done(null, result);
  });
};

/**
 * ==========================================
 * 10) Query Chain
 * ==========================================
 * Find people who like burritos.
 * Sort by name.
 * Limit 2 docs.
 * Hide age.
 * Exec(done)
 */
const queryChain = (done) => {
  const foodToSearch = "burritos";

  Person.find({ favoriteFoods: foodToSearch })
    .sort({ name: 1 })
    .limit(2)
    .select({ age: 0 }) // cacher age
    .exec((err, data) => {
      if (err) return done(err);
      return done(null, data);
    });
};

/**
 * ==========================================
 * Exports (tests)
 * ==========================================
 * Les tests du checkpoint importent souvent ces exports.
 */
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain,
};

const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const uri = "mongodb+srv://admin:Kaparoca05@clusterkarla.ncl29y6.mongodb.net/?appName=ClusterKarla";
const client = new MongoClient(uri);

let db;

async function connectDB() {
  await client.connect();
  db = client.db("moviestream");
  console.log("Conectado a MongoDB");
}

connectDB();

// =========================
// MOVIES CRUD
// =========================

// GET all movies
app.get("/movies", async (req, res) => {
  const movies = await db.collection("movie").find().toArray();
  res.json(movies);
});

// CREATE movie
app.post("/movies", async (req, res) => {
  const result = await db.collection("movie").insertOne(req.body);
  res.json(result);
});

// UPDATE movie
app.put("/movies/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.collection("movie").updateOne(
    { _id: id },
    { $set: req.body }
  );
  res.send("Updated");
});

// DELETE movie
app.delete("/movies/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.collection("movie").deleteOne({ _id: id });
  res.send("Deleted");
});

// =========================
// CUSTOMERS CRUD
// =========================

app.get("/customers", async (req, res) => {
  const users = await db.collection("customers").find().toArray();
  res.json(users);
});

app.post("/customers", async (req, res) => {
  const result = await db.collection("customers").insertOne(req.body);
  res.json(result);
});

app.delete("/customers/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.collection("customers").deleteOne({ _id: id });
  res.send("Deleted");
});

// =========================

app.listen(3000, () => {
  console.log("Server corriendo en http://localhost:3000");
});
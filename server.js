const path = require("path");
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/expenses_db";

let db;
let expenses;

async function connect() {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  db = client.db();
  expenses = db.collection("expenses");
  await expenses.createIndex({ date: -1 });
  console.log("Connected to MongoDB");
}

app.use(express.json());
app.use(express.static(path.join(__dirname)));

function mapExpense(doc) {
  return {
    _id: doc._id.toString(),
    description: doc.description,
    category: doc.category,
    amount: Number(doc.amount) || 0,
    date: doc.date,
  };
}

app.get("/api/expenses", async (req, res) => {
  try {
    const items = await expenses.find().sort({ date: -1, _id: -1 }).toArray();
    res.json(items.map(mapExpense));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch expenses" });
  }
});

app.post("/api/expenses", async (req, res) => {
  try {
    const { description, category, amount, date } = req.body || {};
    const doc = {
      description: String(description || "").trim(),
      category: String(category || "").trim(),
      amount: Number(amount) || 0,
      date: date || new Date().toISOString().slice(0, 10),
    };
    if (!doc.description || !doc.category) {
      return res.status(400).json({ error: "Description and category are required" });
    }
    const result = await expenses.insertOne(doc);
    res.status(201).json(mapExpense({ ...doc, _id: result.insertedId }));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add expense" });
  }
});

app.put("/api/expenses/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { description, category, amount, date } = req.body || {};
    const doc = {
      description: String(description || "").trim(),
      category: String(category || "").trim(),
      amount: Number(amount) || 0,
      date: date || new Date().toISOString().slice(0, 10),
    };
    if (!doc.description || !doc.category) {
      return res.status(400).json({ error: "Description and category are required" });
    }
    const result = await expenses.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: doc },
      { returnDocument: "after" }
    );
    if (!result.value) {
      return res.status(404).json({ error: "Expense not found" });
    }
    res.json(mapExpense(result.value));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update expense" });
  }
});

app.delete("/api/expenses/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await expenses.deleteOne({ _id: new ObjectId(id) });
    if (!result.deletedCount) {
      return res.status(404).json({ error: "Expense not found" });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete expense" });
  }
});

app.delete("/api/expenses", async (_req, res) => {
  try {
    await expenses.deleteMany({});
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to reset expenses" });
  }
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

connect()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server", err);
    process.exit(1);
  });


const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let flashcards = [
  {
    id: 1,
    question: "What is HTML?",
    answer: "HyperText Markup Language"
  }
];

app.get("/flashcards", (req, res) => {
  res.json(flashcards);
});

app.post("/flashcards", (req, res) => {
  const card = {
    id: Date.now(),
    question: req.body.question,
    answer: req.body.answer
  };

  flashcards.push(card);

  res.status(201).json(card);
});

app.delete("/flashcards/:id", (req, res) => {
  flashcards = flashcards.filter(
    card => card.id != req.params.id
  );

  res.json({
    message: "Deleted"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
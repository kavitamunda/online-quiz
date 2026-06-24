const router = require("express").Router();
const Quiz = require("../models/Quiz");
const auth = require("../middleware/auth");

// Create Quiz
router.post("/create", auth, async (req, res) => {
  try {
    const quiz = new Quiz({
      title: req.body.title,
      questions: req.body.questions,
      createdBy: req.user.id,
    });

    await quiz.save();
    res.json(quiz);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

// Get all quizzes
router.get("/", async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.json(quizzes);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

// Get one quiz
router.get("/:id", async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    res.json(quiz);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

module.exports = router;
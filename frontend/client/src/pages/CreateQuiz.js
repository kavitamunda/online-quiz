import { useState } from "react";
import axios from "axios";

function CreateQuiz() {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: "",
        options: ["", "", "", ""],
        answer: ""
      }
    ]);
  };

  const handleQuestion = (index, value) => {
    const data = [...questions];
    data[index].question = value;
    setQuestions(data);
  };

  const handleOption = (qIndex, oIndex, value) => {
    const data = [...questions];
    data[qIndex].options[oIndex] = value;
    setQuestions(data);
  };

  const handleAnswer = (index, value) => {
    const data = [...questions];
    data[index].answer = value;
    setQuestions(data);
  };

  const saveQuiz = async () => {
    await axios.post(
      "http://localhost:5000/api/quiz/create",
      {
        title,
        questions
      },
      {
        headers: {
            token: localStorage.getItem("token")
          }
      }
    );

    alert("Quiz Created Successfully");
  
  };

  return (
    <div>
      <h1>Create Quiz</h1>

      <input
        placeholder="Quiz Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <button onClick={addQuestion}>
        Add Question
      </button>

      <br /><br />

      {questions.map((q, index) => (
        <div key={index}>
          <input
            placeholder="Question"
            onChange={(e) =>
              handleQuestion(index, e.target.value)
            }
          />

          <br />

          {q.options.map((op, i) => (
            <input
              key={i}
              placeholder={`Option ${i + 1}`}
              onChange={(e) =>
                handleOption(
                  index,
                  i,
                  e.target.value
                )
              }
            />
          ))}

          <br />

          <input
            placeholder="Correct Answer"
            onChange={(e) =>
              handleAnswer(index, e.target.value)
            }
          />

          <hr />
        </div>
      ))}

      <button onClick={saveQuiz}>
        Save Quiz
      </button>
    </div>
  );
}

export default CreateQuiz;
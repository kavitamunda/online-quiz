import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function QuizList() {
  const [quiz, setQuiz] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/quiz")
      .then((res) => {
        setQuiz(res.data);
      });
  }, []);

  return (
    <div>
      <h1>Available Quizzes</h1>

      {quiz.map((q) => (
        <div key={q._id}>
          <h2>{q.title}</h2>

          <Link to={`/quiz/${q._id}`}>
            Attempt Quiz
          </Link>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default QuizList;
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function TakeQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState([]);
  const [time, setTime] = useState(30);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/quiz/${id}`)
      .then((res) => {
        setQuiz(res.data);
      });
  }, [id]);

  // Timer
  useEffect(() => {
    if (time > 0) {
      const timer = setTimeout(() => {
        setTime(time - 1);
      }, 1000);

      return () => clearTimeout(timer);
    } else {
      finishQuiz();
    }
  }, [time]);

  const checkAnswer = (
    selected,
    answer,
    index
  ) => {
    if (answered.includes(index)) return;

    setAnswered([...answered, index]);

    if (selected === answer) {
      setScore((prev) => prev + 1);
    }
  };

  const finishQuiz = () => {
    if (!quiz) return;

    navigate("/result", {
      state: {
        score: score,
        total: quiz.questions.length,
      },
    });
  };

  if (!quiz) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>{quiz.title}</h1>

      <h3>Time Left: {time} seconds</h3>

      {quiz.questions.map((q, index) => (
        <div key={index}>
          <h3>{q.question}</h3>

          {q.options.map((op, i) => (
            <button
              key={i}
              onClick={() =>
                checkAnswer(
                  op,
                  q.answer,
                  index
                )
              }
            >
              {op}
            </button>
          ))}

          <hr />
        </div>
      ))}

      <button onClick={finishQuiz}>
        Submit Quiz
      </button>
    </div>
  );
}

export default TakeQuiz;
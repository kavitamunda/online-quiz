import { useLocation } from "react-router-dom";

function Result() {
  const location = useLocation();

  const { score, total } = location.state;

  return (
    <div>
      <h1>Quiz Completed 🎉</h1>

      <h2>
        Your Score: {score}/{total}
      </h2>

      <h3>
        Percentage:
        {((score / total) * 100).toFixed(2)}%
      </h3>
    </div>
  );
}

export default Result;
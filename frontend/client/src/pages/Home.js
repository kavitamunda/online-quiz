import { useState } from "react";

function Home() {
  const [dark, setDark] = useState(false);

  return (
    <div
      style={{
        backgroundColor: dark ? "#222" : "#f4f4f4",
        color: dark ? "#fff" : "#000",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <div className="container">
        <div className="card">
         <h1>Online Quiz Maker</h1>

         <button
           onClick={() => setDark(!dark)}
         >
           {dark ? "Light Mode" : "Dark Mode"}
         </button>

         <br /><br />

         <a href="/register">Register</a>

         <br /><br />

         <a href="/login">Login</a>

         <br /><br />

         <a href="/create">Create Quiz</a>

         <br /><br />

         <a href="/quizzes">Take Quiz</a>
    </div>
   </div>
  </div>
  );
}

export default Home;
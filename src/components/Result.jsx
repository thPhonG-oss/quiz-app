import React from "react";

const Result = ({ score, totalQuestionNum, restartQuiz, rewatchQuiz }) => {
  return (
    <div className="container">
      <h2>Result</h2>
      <p className="result">
        Your true answer is {score}/{totalQuestionNum}
      </p>
      <div className="resultButtonsContainer">
        <button className="result-button" onClick={rewatchQuiz}>
          View result
        </button>
        <button className="result-button" onClick={restartQuiz}>
          Answer again
        </button>
      </div>
    </div>
  );
};

export default Result;

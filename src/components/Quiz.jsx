import React from "react";
import {
  useState,
  useEffect,
} from "react"; /*useState là một hook để quản lý state trong React*/
import Result from "./Result";

const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris",
  },
  {
    question: "What is the capital of Germany?",
    options: ["Berlin", "London", "Madrid", "Paris"],
    answer: "Berlin",
  },
  {
    question: "What is the capital of Spain?",
    options: ["Madrid", "London", "Berlin", "Paris"],
    answer: "Madrid",
  },
  {
    question: "What is the capital of Italy?",
    options: ["Rome", "London", "Berlin", "Paris"],
    answer: "Rome",
  },
  {
    question: "What is the capital of Portugal?",
    options: ["Lisbon", "London", "Berlin", "Paris"],
    answer: "Lisbon",
  },
  {
    question: "What is the capital of Greece?",
    options: ["Athens", "London", "Berlin", "Paris"],
    answer: "Athens",
  },
  {
    question: "What is the capital of Netherlands?",
    options: ["Amsterdam", "London", "Berlin", "Paris"],
    answer: "Amsterdam",
  },
  {
    question: "What is the capital of Belgium?",
    options: ["Brussels", "London", "Berlin", "Paris"],
    answer: "Brussels",
  },
  {
    question: "What is the capital of Switzerland?",
    options: ["Bern", "London", "Berlin", "Paris"],
    answer: "Bern",
  },
  {
    question: "What is the capital of Austria?",
    options: ["Vienna", "London", "Berlin", "Paris"],
    answer: "Vienna",
  },
];

const Quiz = () => {
  /*Component bắt đầu bằng chữ in hoa*/
  /*return chỉ trả về một thẻ duy nhất, <></> là fragment và chỉ dùng trong jsx, không hiển thị trên html*/
  /*Cú pháp này array destructuring, tức là phân rã mảng ra thành các giá trị riêng biệt*/
  const [optionSelected, setOptionSelected] =
    useState(
      ""
    ); /*optionSelected là state, setOptionSelected là hàm callback để cập nhật gia tri state, "" là giá trị mặc định*/
  const [userAnswers, setUserAnswers] = useState(
    Array.from({ length: quizData.length })
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [isQuizEnded, setIsQuizEnded] = useState(false);

  const [score, setScore] = useState(0);

  const handleSelectOption = (option, index) => {
    if (option === quizData[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }

    setOptionSelected(option);

    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestion] = index;
    setUserAnswers(newUserAnswers);
  };

  const goNext = () => {
    if (currentQuestion === quizData.length - 1) {
      setIsQuizEnded(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) setCurrentQuestion((prev) => prev - 1);
  };

  useEffect(() => {
    const answer = Number(userAnswers[currentQuestion]);
    const pastOptionSelected = quizData[currentQuestion].options[answer];

    if (answer != undefined) {
      setOptionSelected(pastOptionSelected);
    } else {
      setOptionSelected("");
    }
  }, [currentQuestion, userAnswers]);

  //   useEffect(() => {
  //     if (optionSelected === quizData[currentQuestion].answer) {
  //       setScore((prev) => prev + 1);
  //     }
  //   }, [optionSelected]);

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setIsQuizEnded(false);
    setOptionSelected("");
    setScore(0);
    setUserAnswers(Array.from({ length: quizData.length }));
  };

  const rewatchQuiz = () => {
    setCurrentQuestion(0);
    setIsQuizEnded(false);
  };

  if (isQuizEnded) {
    return (
      <Result
        score={score}
        totalQuestionNum={quizData.length}
        restartQuiz={restartQuiz}
        rewatchQuiz={rewatchQuiz}
      />
    );
  }

  return (
    <>
      <h2>Question {currentQuestion + 1}</h2>
      <p className="question">{quizData[currentQuestion].question}</p>
      {quizData[currentQuestion].options.map((option, index) => (
        <button
          key={index}
          className={`option ${optionSelected === option ? "selected" : ""}`}
          disabled={!!optionSelected && optionSelected !== option}
          onClick={() => handleSelectOption(option, index)}
        >
          {option}
        </button>
      ))}

      {optionSelected ? (
        optionSelected === quizData[currentQuestion].answer ? (
          <p className="correct-answer">Correct</p>
        ) : (
          <p className="incorrect-answer">Incorrect</p>
        )
      ) : (
        ""
      )}

      <div className="nav-buttons">
        <button
          className="nav-button"
          onClick={goBack}
          disabled={currentQuestion === 0}
        >
          Previous
        </button>
        <button
          className="nav-button"
          onClick={goNext}
          disabled={!optionSelected}
        >
          {currentQuestion === quizData.length - 1 ? "Complete quiz" : "Next"}
        </button>
      </div>
    </>
  );
};

export default Quiz;

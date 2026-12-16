import { useState } from "react";
import { Link } from "react-router-dom";
import "./Practice.css";

const questions = [
    {
        question: "What is 25% of 200?",
        options: ["25", "40", "50", "75"],
        answer: "50"
    },
    {
        question: "If 5x = 40, what is the value of x?",
        options: ["5", "8", "10", "12"],
        answer: "8"
    },
    {
        question: "Which number comes next? 2, 4, 8, 16, ?",
        options: ["20", "24", "32", "36"],
        answer: "32"
    },
    {
        question: "A train travels 60 km in 1 hour. How far will it travel in 3 hours?",
        options: ["120 km", "150 km", "180 km", "200 km"],
        answer: "180 km"
    },
    {
        question: "Which of the following is a programming language?",
        options: ["HTML", "CSS", "Java", "SQL"],
        answer: "Java"
    }
];

function Practice() {

    const [currentQuestion, setCurrentQuestion] = useState(0);

    const [selectedAnswer, setSelectedAnswer] = useState("");

    const [score, setScore] = useState(0);

    const [completed, setCompleted] = useState(false);


    const question = questions[currentQuestion];


    // Handle next question and submit test
    const handleNext = () => {

        if (!selectedAnswer) {
            alert("Please select an answer");
            return;
        }

        const updatedScore =
            score + (selectedAnswer === question.answer ? 1 : 0);

        setScore(updatedScore);

        if (currentQuestion === questions.length - 1) {

            setCompleted(true);

            // Save completed test count for logged-in student
            const userId = localStorage.getItem("userId");

            if (userId) {

                const key = `completedTests_${userId}`;

                const previousCount =
                    Number(localStorage.getItem(key)) || 0;

                localStorage.setItem(
                    key,
                    previousCount + 1
                );

            }

        } else {

            setCurrentQuestion(currentQuestion + 1);

            setSelectedAnswer("");

        }

    };


    // Restart test
    const restartTest = () => {

        setCurrentQuestion(0);

        setSelectedAnswer("");

        setScore(0);

        setCompleted(false);

    };


    // RESULT PAGE
    if (completed) {

        return (

            <div className="practice-page">

                <nav className="practice-navbar">

                    <div className="practice-logo">
                        🎓 CareerLaunch
                    </div>

                    <Link to="/dashboard">
                        Dashboard
                    </Link>

                </nav>


                <div className="result-container">

                    <div className="result-card">

                        <div className="result-icon">
                            🎉
                        </div>

                        <h1>
                            Test Completed!
                        </h1>

                        <p>
                            Great job! You have completed the
                            aptitude practice test.
                        </p>

                        <div className="score-circle">

                            <strong>
                                {score}/{questions.length}
                            </strong>

                            <span>
                                Score
                            </span>

                        </div>

                        <button
                            className="restart-btn"
                            onClick={restartTest}
                        >
                            Try Again
                        </button>

                        <Link
                            to="/dashboard"
                            className="dashboard-btn"
                        >
                            Back to Dashboard
                        </Link>

                    </div>

                </div>

            </div>

        );

    }


    return (

        <div className="practice-page">

            {/* NAVBAR */}

            <nav className="practice-navbar">

                <div className="practice-logo">
                    🎓 CareerLaunch
                </div>

                <div className="practice-links">

                    <Link to="/dashboard">
                        Dashboard
                    </Link>

                    <Link to="/jobs">
                        Jobs
                    </Link>

                    <Link to="/practice" className="active">
                        Practice
                    </Link>

                </div>

            </nav>


            {/* CONTENT */}

            <main className="practice-container">

                <div className="practice-heading">

                    <span>
                        🧠 PLACEMENT PREPARATION
                    </span>

                    <h1>
                        Aptitude Practice
                    </h1>

                    <p>
                        Test your knowledge and improve your
                        placement preparation.
                    </p>

                </div>


                {/* PROGRESS */}

                <div className="question-progress">

                    <div>

                        Question{" "}

                        <strong>
                            {currentQuestion + 1}
                        </strong>

                        {" "}of{" "}

                        <strong>
                            {questions.length}
                        </strong>

                    </div>

                    <span>
                        {Math.round(
                            ((currentQuestion + 1) /
                                questions.length) * 100
                        )}%
                    </span>

                </div>


                <div className="progress-line">

                    <div
                        style={{
                            width:
                                `${((currentQuestion + 1) /
                                    questions.length) * 100}%`
                        }}
                    ></div>

                </div>


                {/* QUESTION CARD */}

                <div className="question-card">

                    <div className="question-number">
                        Question {currentQuestion + 1}
                    </div>

                    <h2>
                        {question.question}
                    </h2>


                    <div className="options">

                        {question.options.map(
                            (option, index) => (

                                <button
                                    key={index}
                                    className={
                                        selectedAnswer === option
                                            ? "option selected"
                                            : "option"
                                    }
                                    onClick={() =>
                                        setSelectedAnswer(option)
                                    }
                                >

                                    <span>
                                        {String.fromCharCode(65 + index)}
                                    </span>

                                    {option}

                                </button>

                            )
                        )}

                    </div>


                    <button
                        className="next-btn"
                        onClick={handleNext}
                    >

                        {currentQuestion === questions.length - 1
                            ? "Submit Test →"
                            : "Next Question →"}

                    </button>

                </div>

            </main>

        </div>

    );

}

export default Practice;
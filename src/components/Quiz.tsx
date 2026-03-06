import React from "react"

interface QuizProps {
    quiz: {
        question: string;
        options: string[];
        correctption?: number;
    }
}

const Quiz: React.FC<QuizProps> = ({quiz}) => {
    return (
        <div>
            <p>{quiz.question}</p>
            <ul>
                {quiz.options.map((option, index) => (
                    <li key={index}>{option}</li>
                ))}
            </ul>
        </div>
    )
}

export default Quiz
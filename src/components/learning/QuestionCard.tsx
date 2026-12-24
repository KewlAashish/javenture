import { useState } from "react"

import type { Question } from "../../types/curriculum"

import "./QuestionCard.css"

interface QuestionCardProps {
  question: Question
  number: number
}

const optionLetter = (index: number) => String.fromCharCode(65 + index)

function QuestionCard({
  question,
  number
}: QuestionCardProps) {
  const [selectedOptionId, setSelectedOptionId] =
    useState<string | null>(null)

  const [showHint, setShowHint] = useState(false)

  const [submitted, setSubmitted] = useState(false)

  const selectedOption = question.options.find(
    (option) => option.id === selectedOptionId
  )

  const isCorrect =
    selectedOptionId === question.correctOptionId

  function tryAgain() {
    setSelectedOptionId(null)
    setSubmitted(false)
  }

  return (
    <article className="question-card">
      <div className="question-number">
        Question {String(number).padStart(2, "0")}
      </div>

      <h3>{question.title}</h3>

      <p className="question-description">
        {question.description}
      </p>

      <div className="question-options">
        {question.options.map((option, index) => {
          const isSelected =
            option.id === selectedOptionId

          const resultClass =
            submitted && isSelected
              ? isCorrect
                ? "option-correct"
                : "option-incorrect"
              : ""

          return (
            <button
              key={option.id}
              aria-pressed={isSelected}
              disabled={submitted}
              className={`question-option ${
                isSelected ? "option-selected" : ""
              } ${resultClass}`}
              onClick={() =>
                setSelectedOptionId(option.id)
              }
            >
              <span className="option-letter">
                {optionLetter(index)}
              </span>

              <span>{option.text}</span>
            </button>
          )
        })}
      </div>

      <div className="question-actions">
        {submitted ? (
          <button
            className="check-answer"
            onClick={tryAgain}
          >
            Try again
          </button>
        ) : (
          <button
            className="check-answer"
            disabled={!selectedOptionId}
            onClick={() => setSubmitted(true)}
          >
            Check answer
          </button>
        )}

        <button
          className="hint-button"
          onClick={() => setShowHint(!showHint)}
        >
          {showHint ? "Hide hint" : "Show hint"}
        </button>
      </div>

      {showHint && (
        <div className="question-hint">
          {question.hint}
        </div>
      )}

      <div aria-live="polite">
        {submitted && selectedOption && (
          <div
            className={`answer-feedback ${
              isCorrect
                ? "feedback-correct"
                : "feedback-incorrect"
            }`}
          >
            <strong>
              {isCorrect
                ? "That's correct."
                : "Let's think again."}
            </strong>

            <p>{selectedOption.explanation}</p>
          </div>
        )}
      </div>

      {submitted && isCorrect && (
        <details className="option-explanations">
          <summary>
            Understand the other options
          </summary>

          {question.options.map((option, index) => {
            if (option.id === question.correctOptionId) return null

            return (
              <p key={option.id}>
                <strong>{optionLetter(index)}.{" "}</strong>
                {option.explanation}
              </p>
            )
          })}
        </details>
      )}
    </article>
  )
}

export default QuestionCard
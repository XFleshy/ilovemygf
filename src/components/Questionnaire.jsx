import { useState } from 'react'
import './Questionnaire.css'

const questions = [
  {
    id: 1,
    question: "Kiedy Jest Nasza Rocznica? 💕",
    options: ["July 19th", "March 23rd", "August 3rd", "September 1st"],
    correct: 1
  },
  {
    id: 2,
    question: "Co kocham w Tobie najbardziej?",
    options: ["Wszystko! 💖", "Tylko Twój Wygląd", "Twoje Gotowanko", "Nic Specjalnego"],
    correct: 0
  },
  {
    id: 3,
    question: "Jak bardzo cie kocham?",
    options: ["W nieskończoność i jeszcze dalej! 🚀", "Tak Troszke", "Ty Mnie Kochasz Bardziej", "Niewiem"],
    correct: 0
  },
  {
    id: 4,
    question: "Czy wybrałbym Cię ponownie?",
    options: ["Na Zawsze i na Wieczność. 💍", "Może", "Pewnie Nie", "Muszę Się Zastanowić"],
    correct: 0
  },
  {
    id: 5,
    question: "Czym dla mnie Jesteś?",
    options: ["Moim Całym Światem 🌍", "Jakimś Randomem", "Kogoś Kogo Znam", "Nieznajomą"],
    correct: 0
  }
]

function Questionnaire({ onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selectedOption, setSelectedOption] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const handleOptionClick = (optionIndex) => {
    if (showFeedback) return

    setSelectedOption(optionIndex)
    const correct = optionIndex === questions[currentQuestion].correct
    setIsCorrect(correct)
    setShowFeedback(true)

    const newAnswers = [...answers, { questionId: questions[currentQuestion].id, correct }]
    setAnswers(newAnswers)

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1)
        setSelectedOption(null)
        setShowFeedback(false)
      } else {
        // Quiz complete - check if all correct
        const allCorrect = newAnswers.every(a => a.correct)
        onComplete(allCorrect)
      }
    }, 1200)
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="quiz-container glass-card">
      <div className="quiz-header">
        <span className="quiz-badge">Question {currentQuestion + 1}/{questions.length}</span>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <h2 className="quiz-question">{question.question}</h2>

      <div className="options-grid">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={`option-btn ${
              selectedOption === index
                ? (index === question.correct ? 'correct' : 'incorrect')
                : ''
            } ${showFeedback && index === question.correct ? 'reveal-correct' : ''}`}
            onClick={() => handleOptionClick(index)}
            disabled={showFeedback}
          >
            <span className="option-letter">{String.fromCharCode(65 + index)}</span>
            <span className="option-text">{option}</span>
          </button>
        ))}
      </div>

      {showFeedback && (
        <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
          {isCorrect ? (
            <span>Perfect! Kocham Cię! 💕</span>
          ) : (
            <span>Hmm... Silly Małe Bobo 🤔</span>
          )}
        </div>
      )}

      <div className="quiz-footer">
        <span className="hearts-display">
          {answers.map((a, i) => (
            <span key={i} className={a.correct ? 'heart-correct' : 'heart-wrong'}>
              {a.correct ? '💖' : '💔'}
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}

export default Questionnaire

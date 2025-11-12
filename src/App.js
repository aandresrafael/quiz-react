import { useState } from 'react';
import './App.css';

function App() {
  const questions = [
    {
      questionText: 'What is the capital of France?',
      options: ["Berlin", "Madrid", "Paris", "Lisbon"],
      correct: 'Paris',
    },
    {
      questionText: 'The iPhone was created by which company?',
      options: ['Apple', 'Intel', 'Amazon', 'Microsoft'],
      correct: 'Apple'
    },
    {
      questionText: 'How many Harry Potter books are there?',
      options: ['1', '4', '6', '7'],
      correct: '7'
    },
    {
      questionText: 'What is the largest planet in our Solar System?',
      options: ['Earth', 'Jupiter', 'Mars', 'Saturn'],
      correct: 'Jupiter'
    },
    {
      questionText: 'what is the capital of Japan?',
      options: ['Tokyo', 'Seoul', 'Beijing', 'Bangkok'],
      correct: 'Tokyo'
    },

  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');

  const setValue = (e) => {
    setSelectedOption(e.target.value);
  }

  const handleAnswer = () => {
    if (selectedOption === questions[currentQuestionIndex].correct) {
      setScore(score + 1);
    }
    setCurrentQuestionIndex(currentQuestionIndex + 1);
    setSelectedOption('');
  }

  return (
    <div className="App">

        <h1>Quiz Application</h1>
          {(currentQuestionIndex < questions.length) ? (
            <div>
              <div key={currentQuestionIndex} style={{ margin: '20px', textAlign: 'left' }}>
                <h3>{questions[currentQuestionIndex].questionText}</h3>
                <ul>
                  {questions[currentQuestionIndex].options.map((option, idx) => (
                    <div>
                      <input
                        type="radio"
                        key={idx}
                        name="option"
                        value={option}
                        checked={selectedOption === option}
                        onChange={ setValue } />
                      <label>{option}</label>
                    </div>
                  ))}
                </ul>
              </div>
              <button onClick={handleAnswer}>Submit</button>
            </div>
          ) :
          (
            <h2>Your final score is {score} out of {questions.length}</h2>
          )
        }


    </div>
  );
}

export default App;

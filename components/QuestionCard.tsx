import React, { useState } from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer }) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
  };

  const handleSubmit = () => {
    if (!selectedOptionId) return;
    setIsAnswered(true);
    const isCorrect = selectedOptionId === question.correctOptionId;
    
    setTimeout(() => {
      onAnswer(isCorrect);
      // Reset for next question
      setSelectedOptionId(null);
      setIsAnswered(false);
    }, 1500); // Wait to show feedback before moving on
  };

  const getButtonClass = (optionId: string) => {
    if (!isAnswered) {
      return selectedOptionId === optionId
        ? 'bg-secondary text-white'
        : 'bg-white hover:bg-gray-100';
    }

    if (optionId === question.correctOptionId) {
      return 'bg-success text-white';
    }
    
    if (optionId === selectedOptionId && optionId !== question.correctOptionId) {
      return 'bg-danger text-white';
    }

    return 'bg-white opacity-60';
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg animate-fade-in">
      <p className="text-lg md:text-xl font-semibold text-gray-800 mb-6">{question.questionText}</p>
      <div className="space-y-3">
        {question.options.map(option => (
          <button
            key={option.id}
            onClick={() => handleSelectOption(option.id)}
            disabled={isAnswered}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 ${getButtonClass(option.id)} ${!isAnswered ? 'cursor-pointer' : 'cursor-default'}`}
          >
            <span className="font-bold mr-2">{option.id}.</span> {option.text}
          </button>
        ))}
      </div>
      
      {!isAnswered && (
        <button
          onClick={handleSubmit}
          disabled={!selectedOptionId}
          className="mt-6 w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Submit Answer
        </button>
      )}

      {isAnswered && (
         <div className="mt-6 p-4 bg-gray-100 rounded-lg border-l-4 border-accent">
            <h4 className="font-bold text-primary">Explanation:</h4>
            <p className="text-gray-700">{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

// FIX: Added default export for the component.
export default QuestionCard;

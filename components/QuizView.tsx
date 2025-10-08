
import React, { useState, useMemo } from 'react';
import { Question } from '../types';
import QuestionCard from './QuestionCard';

interface QuizViewProps {
  questions: Question[];
  updateProgress: (questionId: string, result: 'correct' | 'incorrect') => void;
  onComplete: (incorrectQuestions: Question[]) => void;
}

const QUESTIONS_PER_PAGE = 5;

const QuizView: React.FC<QuizViewProps> = ({ questions, updateProgress, onComplete }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [incorrectQuestions, setIncorrectQuestions] = useState<Question[]>([]);

  const questionsInSet = useMemo(() => {
    const start = currentPage * QUESTIONS_PER_PAGE;
    const end = start + QUESTIONS_PER_PAGE;
    return questions.slice(start, end);
  }, [questions, currentPage]);
  
  const currentQuestion = questionsInSet[currentQuestionIndex];

  const handleNextQuestion = (isCorrect: boolean) => {
    if (!isCorrect) {
      setIncorrectQuestions(prev => [...prev, currentQuestion]);
    }
    updateProgress(currentQuestion.id, isCorrect ? 'correct' : 'incorrect');

    const isLastQuestionInSet = currentQuestionIndex === questionsInSet.length - 1;
    const isLastQuestionOverall = (currentPage * QUESTIONS_PER_PAGE) + currentQuestionIndex === questions.length - 1;

    if (isLastQuestionOverall) {
      onComplete(incorrectQuestions.concat(isCorrect ? [] : [currentQuestion]));
    } else if (isLastQuestionInSet) {
      setCurrentPage(prev => prev + 1);
      setCurrentQuestionIndex(0);
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };
  
  const totalQuestions = questions.length;
  const currentQuestionNumber = currentPage * QUESTIONS_PER_PAGE + currentQuestionIndex + 1;
  const progressPercentage = (currentQuestionNumber / totalQuestions) * 100;

  if (!currentQuestion) {
    return <div className="text-center p-8">Loading questions...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto">
        <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-primary">Question {currentQuestionNumber} of {totalQuestions}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-secondary h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
            </div>
        </div>

      <QuestionCard
        key={currentQuestion.id}
        question={currentQuestion}
        onAnswer={handleNextQuestion}
      />
    </div>
  );
};

export default QuizView;

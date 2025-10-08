
import React from 'react';
import { Question } from '../types';

interface FeedbackViewProps {
  incorrectQuestions: Question[];
  onDone: () => void;
}

const FeedbackView: React.FC<FeedbackViewProps> = ({ incorrectQuestions, onDone }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-primary mb-6">Review Your Missed Questions</h2>
      <div className="space-y-6">
        {incorrectQuestions.map((q) => (
          <div key={q.id} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-danger">
            <p className="text-lg font-semibold text-gray-800 mb-4">{q.questionText}</p>
            <div className="space-y-2 mb-4">
              {q.options.map(opt => (
                <div key={opt.id} className={`p-2 rounded ${opt.id === q.correctOptionId ? 'bg-green-100 text-green-800' : 'text-gray-600'}`}>
                  <span className="font-bold">{opt.id}.</span> {opt.text} {opt.id === q.correctOptionId && ' (Correct Answer)'}
                </div>
              ))}
            </div>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h4 className="font-bold text-primary">Explanation:</h4>
                <p className="text-gray-700 mt-1">{q.explanation}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <button
          onClick={onDone}
          className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-colors"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default FeedbackView;

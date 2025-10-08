
import React from 'react';

interface HomeProps {
  setView: (view: 'strand-select' | 'glossary') => void;
  startQuiz: () => void;
  reviewMissed: () => void;
  canReviewMissed: boolean;
}

const Home: React.FC<HomeProps> = ({ setView, startQuiz, reviewMissed, canReviewMissed }) => {
  return (
    <div className="text-center">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-primary mb-2">Welcome to Sports Marketing Prep!</h2>
        <p className="text-gray-600 mb-8">Choose an option below to start your study session.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <HomeButton
            title="Start Full Quiz"
            description="Take a test with questions from all strands."
            onClick={startQuiz}
            color="secondary"
          />
          <HomeButton
            title="Study by Strand"
            description="Focus your efforts on a specific topic."
            onClick={() => setView('strand-select')}
            color="secondary"
          />
          <HomeButton
            title="Review Missed Questions"
            description="Retake questions you previously answered incorrectly."
            onClick={reviewMissed}
            color="danger"
            disabled={!canReviewMissed}
          />
          <HomeButton
            title="View Glossary"
            description="Look up key terms and definitions."
            onClick={() => setView('glossary')}
            color="accent"
          />
        </div>
      </div>
    </div>
  );
};

interface HomeButtonProps {
    title: string;
    description: string;
    onClick: () => void;
    color: 'secondary' | 'danger' | 'accent';
    disabled?: boolean;
}

const HomeButton: React.FC<HomeButtonProps> = ({ title, description, onClick, color, disabled = false }) => {
    const colorClasses = {
        secondary: 'bg-secondary hover:bg-opacity-90',
        danger: 'bg-danger hover:bg-opacity-90',
        accent: 'bg-accent hover:bg-opacity-90 text-primary',
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`p-6 rounded-lg text-left text-white transition-transform duration-200 ease-in-out transform hover:-translate-y-1 ${colorClasses[color]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
            <h3 className="text-xl font-bold mb-1">{title}</h3>
            <p className="text-sm">{description}</p>
        </button>
    )
}


export default Home;

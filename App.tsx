
import React, { useState, useCallback, useMemo } from 'react';
import useTestData from './hooks/useTestData';
import { Question, Strand, Progress } from './types';
import Header from './components/Header';
import Home from './components/Home';
import StrandSelection from './components/StrandSelection';
import QuizView from './components/QuizView';
import FeedbackView from './components/FeedbackView';
import ProgressView from './components/ProgressView';
import GlossaryView from './components/GlossaryView';
import Spinner from './components/Spinner';

type View = 'home' | 'strand-select' | 'quiz' | 'feedback' | 'progress' | 'glossary';

export default function App() {
  const { isLoading, questions, glossary, progress, strands, updateProgress, clearProgress } = useTestData();
  const [view, setView] = useState<View>('home');
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [lastIncorrectQuestions, setLastIncorrectQuestions] = useState<Question[]>([]);

  const startQuiz = useCallback((questionsToAsk: Question[]) => {
    if (questionsToAsk.length > 0) {
      setQuizQuestions(questionsToAsk);
      setView('quiz');
    } else {
      alert("No questions available for this selection.");
      setView('home');
    }
  }, []);

  const handleQuizComplete = useCallback((incorrectQs: Question[]) => {
    setLastIncorrectQuestions(incorrectQs);
    if (incorrectQs.length > 0) {
      setView('feedback');
    } else {
      alert("Congratulations! You answered all questions correctly.");
      setView('home');
    }
  }, []);

  const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };
  
  const getQuestions = useCallback((options: { strandId?: string; missedOnly?: boolean } = {}): Question[] => {
    let filteredQuestions = questions;

    if (options.strandId) {
      filteredQuestions = questions.filter(q => q.strandId === options.strandId);
    }

    if (options.missedOnly) {
      const missedQuestionIds = Object.keys(progress).filter(id => progress[id] === 'incorrect');
      filteredQuestions = questions.filter(q => missedQuestionIds.includes(q.id));
    }
    
    return shuffleArray(filteredQuestions);
  }, [questions, progress]);

  const allMissedQuestions = useMemo(() => {
    return getQuestions({ missedOnly: true });
  }, [getQuestions]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-screen">
          <Spinner />
          <p className="mt-4 text-lg text-primary animate-pulse">Generating your personalized study guide...</p>
        </div>
      );
    }

    switch (view) {
      case 'home':
        return <Home 
          setView={setView} 
          startQuiz={() => startQuiz(getQuestions())} 
          canReviewMissed={allMissedQuestions.length > 0}
          reviewMissed={() => startQuiz(allMissedQuestions)}
        />;
      case 'strand-select':
        return <StrandSelection strands={strands} onSelectStrand={(strandId) => startQuiz(getQuestions({ strandId }))} />;
      case 'quiz':
        return <QuizView questions={quizQuestions} updateProgress={updateProgress} onComplete={handleQuizComplete} />;
      case 'feedback':
        return <FeedbackView incorrectQuestions={lastIncorrectQuestions} onDone={() => setView('home')} />;
      case 'progress':
        return <ProgressView progress={progress} questions={questions} strands={strands} />;
      case 'glossary':
        return <GlossaryView terms={glossary} />;
      default:
        return <Home 
            setView={setView} 
            startQuiz={() => startQuiz(getQuestions())}
            canReviewMissed={allMissedQuestions.length > 0}
            reviewMissed={() => startQuiz(allMissedQuestions)}
          />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header setView={setView} />
      <main className="container mx-auto p-4 md:p-8">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>Test Prep Pro &copy; 2024. All questions are AI-generated for study purposes.</p>
        {Object.keys(progress).length > 0 && 
            <button 
                onClick={clearProgress} 
                className="mt-2 text-red-500 hover:text-red-700 underline">
                Clear My Progress
            </button>
        }
      </footer>
    </div>
  );
}

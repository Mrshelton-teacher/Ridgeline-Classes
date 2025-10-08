
import React from 'react';

interface HeaderProps {
  setView: (view: 'home' | 'progress' | 'glossary') => void;
}

const Header: React.FC<HeaderProps> = ({ setView }) => {
  return (
    <header className="bg-primary shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <h1 
            className="text-2xl md:text-3xl font-bold text-white cursor-pointer"
            onClick={() => setView('home')}
        >
          Test Prep Pro
        </h1>
        <nav className="flex items-center space-x-2 md:space-x-4">
          <button 
            onClick={() => setView('home')} 
            className="text-white hover:text-accent transition-colors duration-200 text-sm md:text-base">
              Home
          </button>
          <button 
            onClick={() => setView('progress')} 
            className="text-white hover:text-accent transition-colors duration-200 text-sm md:text-base">
              Progress
          </button>
          <button 
            onClick={() => setView('glossary')} 
            className="text-white hover:text-accent transition-colors duration-200 text-sm md:text-base">
              Glossary
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;

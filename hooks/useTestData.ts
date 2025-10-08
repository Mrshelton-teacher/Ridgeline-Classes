import { useState, useEffect, useCallback } from 'react';
import { Question, GlossaryTerm, Progress, Strand } from '../types';
import { CURRICULUM_DATA, STATIC_QUESTIONS, STATIC_GLOSSARY } from '../constants';

const useTestData = () => {
  const [questions, setQuestions] = useState<Question[]>(STATIC_QUESTIONS);
  const [glossary, setGlossary] = useState<GlossaryTerm[]>(STATIC_GLOSSARY);
  const [progress, setProgress] = useState<Progress>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const strands: Strand[] = CURRICULUM_DATA;

  useEffect(() => {
    // This effect now only loads progress from cache, as questions and glossary are static.
    setIsLoading(true);
    try {
        const cachedProgress = localStorage.getItem('progress');
        if (cachedProgress) {
          setProgress(JSON.parse(cachedProgress));
        }
    } catch (error) {
        console.error("Failed to load progress from cache:", error);
        localStorage.removeItem('progress'); // Clear corrupted data
    } finally {
        setIsLoading(false);
    }
  }, []);

  const updateProgress = useCallback((questionId: string, result: 'correct' | 'incorrect') => {
    setProgress(prev => {
      const newProgress = { ...prev, [questionId]: result };
      localStorage.setItem('progress', JSON.stringify(newProgress));
      return newProgress;
    });
  }, []);
  
  const clearProgress = useCallback(() => {
      if (window.confirm("Are you sure you want to clear all your progress? This cannot be undone.")) {
        setProgress({});
        localStorage.removeItem('progress');
      }
  }, []);


  return { isLoading, questions, glossary, progress, strands, updateProgress, clearProgress };
};

export default useTestData;


import React, { useMemo } from 'react';
import { Progress, Question, Strand } from '../types';

interface ProgressViewProps {
  progress: Progress;
  questions: Question[];
  strands: Strand[];
}

const ProgressView: React.FC<ProgressViewProps> = ({ progress, questions, strands }) => {

  const progressByStrand = useMemo(() => {
    return strands.map(strand => {
      const strandQuestions = questions.filter(q => q.strandId === strand.id);
      const answeredCorrectly = strandQuestions.filter(q => progress[q.id] === 'correct').length;
      const answeredIncorrectly = strandQuestions.filter(q => progress[q.id] === 'incorrect').length;
      const totalAnswered = answeredCorrectly + answeredIncorrectly;
      const totalQuestionsInStrand = strandQuestions.length;
      
      const mastery = totalAnswered > 0 ? (answeredCorrectly / totalAnswered) * 100 : 0;
      
      return {
        ...strand,
        answeredCorrectly,
        totalAnswered,
        totalQuestionsInStrand,
        mastery: Math.round(mastery),
      };
    });
  }, [progress, questions, strands]);

  const totalCorrect = progressByStrand.reduce((sum, s) => sum + s.answeredCorrectly, 0);
  const totalAnswered = progressByStrand.reduce((sum, s) => sum + s.totalAnswered, 0);
  const overallMastery = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  if (totalAnswered === 0) {
      return (
        <div className="text-center p-10 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-primary mb-2">No Progress Yet</h2>
            <p className="text-gray-600">Start a quiz to see your progress here!</p>
        </div>
      );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-primary mb-8">Your Progress</h2>
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h3 className="text-xl font-bold text-primary mb-4">Overall Mastery</h3>
        <div className="flex items-center gap-4">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div className="bg-secondary h-4 rounded-full" style={{ width: `${overallMastery}%` }}></div>
          </div>
          <span className="font-bold text-lg text-secondary">{overallMastery}%</span>
        </div>
        <p className="text-sm text-gray-500 mt-2">{totalCorrect} of {totalAnswered} questions answered correctly.</p>
      </div>

      <div className="space-y-4">
        {progressByStrand.map(strand => (
          <div key={strand.id} className="bg-white p-5 rounded-lg shadow-sm">
            <h4 className="font-bold text-lg text-primary">{strand.title}</h4>
            <p className="text-sm text-gray-500 mb-3">{strand.answeredCorrectly} / {strand.totalAnswered} answered correctly ({strand.totalQuestionsInStrand} total questions)</p>
            <div className="flex items-center gap-3">
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-accent h-2.5 rounded-full" style={{ width: `${strand.mastery}%` }}></div>
              </div>
              <span className="font-semibold text-sm text-primary">{strand.mastery}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressView;

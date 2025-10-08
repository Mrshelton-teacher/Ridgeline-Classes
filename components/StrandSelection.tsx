
import React from 'react';
import { Strand } from '../types';

interface StrandSelectionProps {
  strands: Strand[];
  onSelectStrand: (strandId: string) => void;
}

const StrandSelection: React.FC<StrandSelectionProps> = ({ strands, onSelectStrand }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-primary mb-6">Select a Strand to Study</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {strands.map((strand) => (
          <div
            key={strand.id}
            onClick={() => onSelectStrand(strand.id)}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 border-l-4 border-secondary"
          >
            <h3 className="text-xl font-bold text-primary mb-2">{strand.title}</h3>
            <p className="text-gray-600 text-sm">{strand.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StrandSelection;

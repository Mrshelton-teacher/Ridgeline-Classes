
import React, { useState, useMemo } from 'react';
import { GlossaryTerm } from '../types';

interface GlossaryViewProps {
  terms: GlossaryTerm[];
}

const GlossaryView: React.FC<GlossaryViewProps> = ({ terms }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = useMemo(() => {
    if (!searchTerm) return terms;
    return terms.filter(
      term =>
        term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
        term.definition.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [terms, searchTerm]);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-primary mb-6">Glossary</h2>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search for a term..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:outline-none"
        />
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <dl className="divide-y divide-gray-200">
          {filteredTerms.map((term, index) => (
            <div key={index} className="px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-md font-medium text-primary">{term.term}</dt>
              <dd className="mt-1 text-md text-gray-900 sm:mt-0 sm:col-span-2">{term.definition}</dd>
            </div>
          ))}
        </dl>
        {filteredTerms.length === 0 && (
            <p className="text-center text-gray-500 py-8">No terms found matching your search.</p>
        )}
      </div>
    </div>
  );
};

export default GlossaryView;

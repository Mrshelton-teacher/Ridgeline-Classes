
export interface Question {
  id: string;
  strandId: string;
  standardId: string;
  questionText: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface Standard {
  id: string;
  title: string;
  description: string;
}

export interface Strand {
  id: string;
  title: string;
  description: string;
  standards: Standard[];
}

export interface Progress {
  [questionId: string]: 'correct' | 'incorrect';
}

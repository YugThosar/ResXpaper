
export interface Artifact {
  type: 'code' | 'dataset' | 'model' | 'other';
  url: string;
  description: string;
}

export interface Paper {
  id: string;
  title: string;
  authors: string[];
  year: number;
  abstract: string;
  paperUrl: string;
  artifacts: Artifact[];
  venue?: string;
  relevanceScore: number;
  keyFocus: string; // New field for the table column
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface SearchState {
  topic: string;
  keywords: string[];
  results: Paper[];
  sources: GroundingSource[];
  isLoading: boolean;
  error: string | null;
}

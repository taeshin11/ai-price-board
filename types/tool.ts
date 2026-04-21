export interface AIModel {
  slug: string;
  name: string;
  provider: string;
  inputPer1M: number;
  outputPer1M: number;
  contextWindow: number;
  features: string[];
  freeOrPaid: 'free' | 'paid';
  apiUrl: string;
  category: 'llm' | 'reasoning' | 'image' | 'code' | 'voice' | 'embedding';
}

export interface Provider {
  slug: string;
  name: string;
  website: string;
  description: string;
  fundingStage: string;
  founded: number;
  hq: string;
}

export type SortField = 'inputPer1M' | 'outputPer1M' | 'contextWindow' | 'name';
export type SortOrder = 'asc' | 'desc';

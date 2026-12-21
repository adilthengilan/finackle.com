export interface QuizOption {
  label: string;
  score: number;
  finding?: string;
}

export interface QuizQuestion {
  q: string;
  options: QuizOption[];
}

export interface QuizArea {
  key: string;
  name: string;
  report_name: string;
  win: string;
  plan: string[];
  questions: QuizQuestion[];
}

export interface QuizBand {
  max: number;
  title: string;
  colour: string;
  text: string;
}

export interface QuizLevel {
  min: number;
  label: string;
}

export interface QuizTimeline {
  max_areas: number;
  text: string;
}

export interface QuizConfig {
  total: number;
  areas: QuizArea[];
  bands: QuizBand[];
  levels: QuizLevel[];
  attention_below: number;
  strong_from: number;
  timelines: QuizTimeline[];
  next_wins: string[];
  next_plan: string[];
  average?: number | null;
  average_count?: number;
}

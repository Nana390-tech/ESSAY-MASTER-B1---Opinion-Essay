export interface UserProgress {
  currentTab: string;
  completedExercises: { [key: string]: boolean };
  scores: { [key: string]: number };
  stars: number;
  essayTopic: string;
  essayDraft: {
    introTopic: string;
    introOpinion: string;
    introExpect: string;
    body1Intro: string;
    body1Reason1: string;
    body1Exp1: string;
    body1Reason2: string;
    body1Exp2: string;
    body1Reason3: string;
    body1Exp3: string;
    body2Intro: string;
    body2Reason1: string;
    body2Exp1: string;
    body2Reason2: string;
    body2Exp2: string;
    body2Reason3: string;
    body2Exp3: string;
    conclusionOpinion: string;
    conclusionConditional: string;
  };
  studentName: string;
  certificateEarned: boolean;
  timestamp?: string;
}

export type TabId =
  | "road-map"
  | "paragraph-plan"
  | "intro-hook"
  | "reasons-my"
  | "reasons-opposite"
  | "conclusion-conditional"
  | "vocabulary-spelling"
  | "essay-studio"
  | "graduation";

export interface ExerciseItem {
  id: string;
  title: string;
  starsRewards: number;
  completed: boolean;
}

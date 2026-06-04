export interface UserInput {
  name: string;
  age: number;
  dreamCareer: string;
  dailyHabits: string;
  biggestGoal: string;
  lifestyle: string;
  // Optional
  personalityType: string;
  dreamLocation: string;
  energyTime: string;
  lifestyleAesthetic: string;
  careerType: string;
  favoriteHobby: string;
  motivation: string;
  workspaceStyle: string;
  optionalCompleted: boolean;
}

export interface FutureProfile {
  id: string;
  name: string;
  age: number;
  dream_career: string;
  daily_habits: string;
  biggest_goal: string;
  lifestyle: string;
  personality_type: string;
  dream_location: string;
  energy_time: string;
  lifestyle_aesthetic: string;
  career_type: string;
  favorite_hobby: string;
  motivation: string;
  workspace_style: string;
  future_story: string;
  future_title: string;
  future_income: string;
  future_routine: string;
  future_advice: string;
  achievements: { year: number; event: string }[];
  personality_evolution: string;
  workspace_vibe: string;
  success_meter: number;
  hidden_talent: string;
  ai_score: number;
  glow_up: string;
  future_quote: string;
  optional_completed: boolean;
  created_at: string;
}

export interface GenerationResult {
  futureTitle: string;
  futureStory: string;
  futureIncome: string;
  futureRoutine: string;
  futureAdvice: string;
  achievements: { year: number; event: string }[];
  personalityEvolution: string;
  workspaceVibe: string;
  successMeter: number;
  hiddenTalent: string;
  aiScore: number;
  glowUp: string;
  futureQuote: string;
}

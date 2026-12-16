// Shared types for seed content modules

export enum Difficulty {
  EASY = "EASY",
  MEDIUM = "MEDIUM",
  HARD = "HARD"
}

export interface SeedMCQ {
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
  difficulty: Difficulty;
}

export interface SeedLesson {
  title: string;
  introduction: string;
  simpleExplanation: string;
  whyItIsUsed: string;
  realWorldAnalogy: string;
  syntax: string;
  explanation: string;
  examples: string;
  codeExamples: string;
  output: string;
  stepByStep: string;
  keyConcepts: string;
  memoryTrick: string;
  commonMistakes: string;
  interviewPoints: string;
  summary: string;
  notes: string;
  resources: string;
}

export interface SeedConcept {
  name: string;
  slug: string;
  reqLesson: boolean;
  reqMCQ: boolean;
  reqPractice: boolean;
  reqAssignment: boolean;
  lesson: SeedLesson;
  mcqs: SeedMCQ[];
  practice?: {
    title: string;
    description: string;
    difficulty: Difficulty;
    topic: string;
    input: string;
    output: string;
    examples: string;
    expectedBehavior: string;
    constraints: string;
    sourceType: string;
    externalUrl?: string;
    isLeetCode: boolean;
  };
  assignment?: {
    title: string;
    description: string;
    instructions: string;
    requirements: string;
    expectedResult: string;
    difficulty: Difficulty;
    submissionType: string;
  };
}

export interface SeedStage {
  name: string;
  concepts: SeedConcept[];
}

export interface SeedAssessmentQuestion {
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
}

export interface SeedRole {
  name: string;
  slug: string;
  category: string;
  description: string;
  difficulty: Difficulty;
  estimatedTime: string;
  skills: string;
  stages: SeedStage[];
  project: {
    title: string;
    problemStatement: string;
    objectives: string;
    requirements: string;
    technologies: string;
    tasks: string;
    expectedOutput: string;
    submissionRequirements: string;
  };
  assessment: {
    title: string;
    description: string;
    passingPercentage: number;
    questions: SeedAssessmentQuestion[];
  };
}

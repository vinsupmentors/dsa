export type ProblemDifficulty = 'Easy' | 'Medium' | 'Hard';
export type Language = 'javascript' | 'python' | 'cpp';
export type VerdictType = 'accepted' | 'wrong_answer' | 'time_limit' | 'runtime_error' | 'pending' | 'running';

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  explanation?: string;
  isHidden?: boolean;
}

export interface Problem {
  id: string;
  title: string;
  slug: string;
  difficulty: ProblemDifficulty;
  tags: string[];
  relatedTopicSlug?: string;
  description: string;
  constraints: string[];
  examples: { input: string; output: string; explanation?: string }[];
  starterCode: Record<Language, string>;
  testCases: TestCase[];
  hints: string[];
  timeComplexity: string;
  spaceComplexity: string;
}

export interface SubmissionResult {
  verdict: VerdictType;
  passedTests: number;
  totalTests: number;
  runtime?: string;
  memory?: string;
  failedCase?: { input: string; expected: string; got: string };
  error?: string;
}

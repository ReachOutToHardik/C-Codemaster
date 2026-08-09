export type StepType = 'theory' | 'quiz' | 'coding' | 'debugging';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface TestCase {
  id: string;
  description: string;
  input?: string;
  expectedOutput?: string;
  requiredPattern?: string; // Regex or string requirement
}

export interface MemoryVar {
  name: string;
  type: string;
  address: string;
  value: string;
  pointsTo?: string;
  isPointer?: boolean;
  scope?: string;
}

export interface Step {
  id: number; // 1 to 100
  title: string;
  module: string;
  moduleId: number; // 1 to 10
  type: StepType;
  difficulty: Difficulty;
  estimatedMinutes: number;
  summary: string;
  content: string; // Detailed theory, code snippets, visual explanations
  initialCode?: string;
  solutionCode?: string;
  hints?: string[];
  quiz?: QuizQuestion;
  testCases?: TestCase[];
  memorySimulationState?: MemoryVar[];
}

export interface UserProgress {
  completedSteps: number[];
  currentStepId: number;
  bookmarkedSteps: number[];
  quizScores: Record<number, number>; // stepId -> score
  userCode: Record<number, string>; // stepId -> code
  streakDays: number;
  lastActiveDate: string;
  unlockedBadges: string[];
}

export interface VirtualFile {
  id: string;
  name: string;
  content: string;
  isHeader?: boolean;
  isMain?: boolean;
}

export interface ExecutionStep {
  stepIndex: number;
  lineNumber: number;
  fileName: string;
  codeSnippet: string;
  stdoutCumulative: string;
  stdoutDelta: string;
  memoryState: MemoryVar[];
  description: string;
}

export interface CompileResult {
  status: 'success' | 'compile_error' | 'runtime_error';
  stdout: string;
  stderr: string;
  exitCode: number;
  lineErrors?: { line: number; message: string }[];
  memoryState?: MemoryVar[];
  debugTrace?: ExecutionStep[];
}

export interface ModuleInfo {
  id: number;
  title: string;
  description: string;
  stepRange: [number, number];
  iconName: string;
  color: string;
}


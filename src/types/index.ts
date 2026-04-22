export type ErrorType =
  | 'careless'
  | 'concept'
  | 'knowledge'
  | 'method'
  | 'comprehension';

export interface WrongQuestion {
  id: string;
  questionText: string;
  studentAnswer: string;
  correctAnswer: string;
  errorType: ErrorType;
  rootCause: string;
  relatedConcepts: string[];
  suggestions: string[];
  createdAt: Date;
  status: 'unmastered' | 'mastered';
}

export interface PracticeRecommendation {
  id: string;
  questionText: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedMinutes: number;
  relatedConcepts: string[];
  questionType: string;
}

export interface LearningProgress {
  totalQuestions: number;
  masteredQuestions: number;
  errorTypeDistribution: Record<ErrorType, number>;
  weeklyProgress: { week: string; correctRate: number }[];
  conceptMastery: Record<string, number>;
}

export interface AnalysisResult {
  errorType: ErrorType;
  rootCause: string;
  relatedConcepts: string[];
  suggestions: string[];
}

export const ERROR_TYPE_CONFIG: Record<ErrorType, { label: string; color: string; bgColor: string }> = {
  careless: { label: '计算失误', color: '#F59E0B', bgColor: '#FEF3C7' },
  concept: { label: '概念混淆', color: '#8B5CF6', bgColor: '#EDE9FE' },
  knowledge: { label: '知识点缺失', color: '#EF4444', bgColor: '#FEE2E2' },
  method: { label: '方法不当', color: '#3B82F6', bgColor: '#DBEAFE' },
  comprehension: { label: '理解偏差', color: '#10B981', bgColor: '#D1FAE5' },
};
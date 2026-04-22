import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { WrongQuestion, LearningProgress, ErrorType } from '../types';

interface AppState {
  wrongQuestions: WrongQuestion[];
  learningProgress: LearningProgress;
}

type Action =
  | { type: 'ADD_WRONG_QUESTION'; payload: WrongQuestion }
  | { type: 'REMOVE_WRONG_QUESTION'; payload: string }
  | { type: 'TOGGLE_STATUS'; payload: string }
  | { type: 'UPDATE_PROGRESS' };

const initialState: AppState = {
  wrongQuestions: [
    {
      id: '1',
      questionText: '求函数 f(x) = x² - 4x + 3 的零点',
      studentAnswer: 'x = 1',
      correctAnswer: 'x = 1 或 x = 3',
      errorType: 'careless',
      rootCause: '在解方程时漏掉了一个根。求零点时应令 f(x) = 0，得到 (x-1)(x-3) = 0，遗漏了 x = 3 这个解。',
      relatedConcepts: ['一元二次方程', '因式分解', '零点概念'],
      suggestions: ['解题时检查是否漏掉任何因式', '零点问题可以用求根公式验证'],
      createdAt: new Date('2026-04-20'),
      status: 'unmastered',
    },
    {
      id: '2',
      questionText: '判断：平行四边形一定是轴对称图形',
      studentAnswer: '正确',
      correctAnswer: '错误',
      errorType: 'concept',
      rootCause: '混淆了平行四边形和特殊平行四边形（矩形、菱形、正方形）的性质。只有矩形、菱形、正方形才是轴对称图形。',
      relatedConcepts: ['平行四边形', '轴对称', '特殊平行四边形'],
      suggestions: ['区分一般平行四边形与特殊平行四边形的性质', '记住：矩形、菱形、正方形是轴对称图形'],
      createdAt: new Date('2026-04-19'),
      status: 'unmastered',
    },
    {
      id: '3',
      questionText: '计算：sin(45°) + cos(45°)',
      studentAnswer: '1',
      correctAnswer: '√2',
      errorType: 'knowledge',
      rootCause: '记错了特殊角的三角函数值。sin(45°) = cos(45°) = √2/2，所以 sin(45°) + cos(45°) = √2/2 + √2/2 = √2。',
      relatedConcepts: ['特殊角三角函数', 'sin/cos关系', '根号运算'],
      suggestions: ['背诵并默写30°、45°、60°的sin/cos值', '多做三角函数基础计算'],
      createdAt: new Date('2026-04-18'),
      status: 'mastered',
    },
  ],
  learningProgress: {
    totalQuestions: 12,
    masteredQuestions: 5,
    errorTypeDistribution: {
      careless: 4,
      concept: 3,
      knowledge: 2,
      method: 2,
      comprehension: 1,
    },
    weeklyProgress: [
      { week: '第一周', correctRate: 65 },
      { week: '第二周', correctRate: 72 },
      { week: '第三周', correctRate: 68 },
      { week: '第四周', correctRate: 78 },
      { week: '第五周', correctRate: 82 },
    ],
    conceptMastery: {
      '一元二次方程': 85,
      '因式分解': 70,
      '平行四边形': 60,
      '三角函数': 75,
      '几何证明': 55,
    },
  },
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_WRONG_QUESTION':
      return {
        ...state,
        wrongQuestions: [action.payload, ...state.wrongQuestions],
      };
    case 'REMOVE_WRONG_QUESTION':
      return {
        ...state,
        wrongQuestions: state.wrongQuestions.filter(q => q.id !== action.payload),
      };
    case 'TOGGLE_STATUS':
      return {
        ...state,
        wrongQuestions: state.wrongQuestions.map(q =>
          q.id === action.payload
            ? { ...q, status: q.status === 'mastered' ? 'unmastered' : 'mastered' }
            : q
        ),
      };
    case 'UPDATE_PROGRESS':
      return {
        ...state,
        learningProgress: {
          ...state.learningProgress,
          masteredQuestions: state.wrongQuestions.filter(q => q.status === 'mastered').length,
        },
      };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
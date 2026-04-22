import { PracticeRecommendation } from '../types';

export const practiceRecommendations: PracticeRecommendation[] = [
  {
    id: 'p1',
    questionText: '求方程 x² - 5x + 6 = 0 的两个根',
    difficulty: 'easy',
    estimatedMinutes: 3,
    relatedConcepts: ['一元二次方程', '因式分解'],
    questionType: '基础计算',
  },
  {
    id: 'p2',
    questionText: '判断：所有的平行四边形都是轴对称图形',
    difficulty: 'easy',
    estimatedMinutes: 2,
    relatedConcepts: ['平行四边形', '轴对称'],
    questionType: '概念判断',
  },
  {
    id: 'p3',
    questionText: '计算：sin(30°) + cos(60°) 的值',
    difficulty: 'medium',
    estimatedMinutes: 5,
    relatedConcepts: ['特殊角三角函数'],
    questionType: '计算题',
  },
  {
    id: 'p4',
    questionText: '已知函数 f(x) = ax² + bx + c，且 f(1) = 0，f(-1) = 0，求 a + c 的值',
    difficulty: 'medium',
    estimatedMinutes: 8,
    relatedConcepts: ['函数概念', '方程组'],
    questionType: '综合题',
  },
  {
    id: 'p5',
    questionText: '在△ABC中，AB = AC，∠A = 40°，求∠B的度数',
    difficulty: 'medium',
    estimatedMinutes: 6,
    relatedConcepts: ['等腰三角形', '内角和'],
    questionType: '几何计算',
  },
  {
    id: 'p6',
    questionText: '化简：√48 - √12 + √27',
    difficulty: 'easy',
    estimatedMinutes: 4,
    relatedConcepts: ['二次根式', '化简技巧'],
    questionType: '计算题',
  },
  {
    id: 'p7',
    questionText: '判断：两个负数相乘，积为正数',
    difficulty: 'easy',
    estimatedMinutes: 1,
    relatedConcepts: ['有理数乘法', '符号法则'],
    questionType: '概念判断',
  },
  {
    id: 'p8',
    questionText: '已知 a > b > 0，比较 a² 和 b² 的大小',
    difficulty: 'easy',
    estimatedMinutes: 2,
    relatedConcepts: ['不等式', '乘法性质'],
    questionType: '逻辑推理',
  },
  {
    id: 'p9',
    questionText: '求函数 y = 2x + 1 与 y = x² 的交点坐标',
    difficulty: 'hard',
    estimatedMinutes: 10,
    relatedConcepts: ['方程组', '函数图像'],
    questionType: '综合题',
  },
  {
    id: 'p10',
    questionText: '化简：(a + b)² - (a - b)²',
    difficulty: 'medium',
    estimatedMinutes: 5,
    relatedConcepts: ['完全平方公式', '整式运算'],
    questionType: '计算题',
  },
];

export function getRecommendationsByConcepts(concepts: string[], count: number = 3): PracticeRecommendation[] {
  const matched = practiceRecommendations.filter(practice =>
    practice.relatedConcepts.some(concept =>
      concepts.some(c => concept.includes(c) || c.includes(concept))
    )
  );

  const unique = matched.filter((item, index, self) =>
    index === self.findIndex(t => t.id === item.id)
  );

  const shuffled = [...unique].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
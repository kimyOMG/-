import { ErrorType, AnalysisResult } from '../types';

const rootCauses: Record<ErrorType, string[]> = {
  careless: [
    '在计算过程中粗心大意，漏看了关键信息',
    '解题步骤不完整，缺少必要的检验环节',
    '抄写题目或答案时出现笔误',
    '时间紧迫导致审题不仔细',
  ],
  concept: [
    '对基本概念的理解存在偏差',
    '混淆了相似但不同的数学概念',
    '概念的记忆不准确或有遗漏',
    '没有真正理解概念的本质含义',
  ],
  knowledge: [
    '相关知识点没有系统掌握',
    '前置知识存在漏洞，影响当前题目的理解',
    '知识迁移能力不足，无法关联已有知识',
    '对某些冷门知识点不熟悉',
  ],
  method: [
    '采用了错误的解题思路或方法',
    '解题方法选择不当，导致计算复杂化',
    '对常用解题技巧掌握不熟练',
    '缺乏一题多解的意识和能力',
  ],
  comprehension: [
    '对题目意图理解有偏差',
    '无法准确提取题目中的有效信息',
    '语文理解能力影响了数学表达的理解',
    '对应用题的场景描述理解不清',
  ],
};

const suggestions: Record<ErrorType, string[]> = {
  careless: [
    '解题时放慢速度，每步都检查一遍',
    '养成验算的习惯，特别是关键步骤',
    '使用错题本记录粗心失误，引以为戒',
    '考试时预留5-10分钟检查时间',
  ],
  concept: [
    '重新阅读教材中相关概念的章节',
    '找几个具体例子来加深理解',
    '制作概念对比表，区分易混淆的概念',
    '向老师或同学讲解这个概念，看是否真正理解',
  ],
  knowledge: [
    '回顾相关章节的系统知识框架',
    '找出知识链条中的薄弱环节重点突破',
    '做专项练习强化基础知识',
    '建立知识点之间的关联图谱',
  ],
  method: [
    '总结这类题目的常用解题方法',
    '学习并模仿标准解题过程',
    '尝试多种方法解题，拓宽思路',
    '归纳同一类型题目的解题套路',
  ],
  comprehension: [
    '仔细圈画题目中的关键词',
    '用自己的话复述题目要求',
    '将应用题转化为数学语言',
    '多做阅读理解类题目提升理解能力',
  ],
};

const relatedConcepts: Record<ErrorType, string[][]> = {
  careless: [
    ['计算技巧', '验算方法', '审题训练'],
    ['草稿规范', '步骤完整', '检查习惯'],
  ],
  concept: [
    ['基础概念', '概念辨析', '定义理解'],
    ['性质判定', '图形性质', '公式记忆'],
  ],
  knowledge: [
    ['基础知识', '公式定理', '定义公理'],
    ['前置知识', '知识迁移', '综合运用'],
  ],
  method: [
    ['解题策略', '思路分析', '方法选择'],
    ['技巧总结', '一题多解', '套路归纳'],
  ],
  comprehension: [
    ['语文基础', '文字理解', '信息提取'],
    ['场景建模', '应用转化', '问题分析'],
  ],
};

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getErrorTypeFromInput(questionText: string, studentAnswer: string, correctAnswer: string): ErrorType {
  const patterns: { keywords: string[]; type: ErrorType }[] = [
    { keywords: ['计算', '求值', '+', '-', '×', '÷'], type: 'careless' },
    { keywords: ['判断', '是否', '概念', '性质'], type: 'concept' },
    { keywords: ['定义', '定理', '公式', '推导'], type: 'knowledge' },
    { keywords: ['方法', '技巧', '解法', '思路'], type: 'method' },
    { keywords: ['理解', '分析', '说明', '为什么'], type: 'comprehension' },
  ];

  const combinedText = questionText + studentAnswer + correctAnswer;
  
  for (const pattern of patterns) {
    if (pattern.keywords.some(keyword => combinedText.includes(keyword))) {
      return pattern.type;
    }
  }

  const types: ErrorType[] = ['careless', 'concept', 'knowledge', 'method', 'comprehension'];
  return getRandomItem(types);
}

export function analyzeQuestion(questionText: string, studentAnswer: string, correctAnswer: string): AnalysisResult {
  const errorType = getErrorTypeFromInput(questionText, studentAnswer, correctAnswer);
  
  const shortRootCause = `这道题目的错误属于"${['计算失误', '概念混淆', '知识点缺失', '方法不当', '理解偏差'][['careless', 'concept', 'knowledge', 'method', 'comprehension'].indexOf(errorType)]}"。`;

  const conceptsGroup = getRandomItem(relatedConcepts[errorType]);
  
  return {
    errorType,
    rootCause: shortRootCause + ' ' + getRandomItem(rootCauses[errorType]),
    relatedConcepts: conceptsGroup,
    suggestions: [
      getRandomItem(suggestions[errorType]),
      getRandomItem(suggestions[errorType]),
    ],
  };
}
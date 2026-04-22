import { Lightbulb, BookOpen, CheckCircle2, AlertCircle } from 'lucide-react';
import Card from '../ui/Card';
import Tag from '../ui/Tag';
import Button from '../ui/Button';
import { AnalysisResult, ERROR_TYPE_CONFIG } from '../../types';

interface AnalysisResultCardProps {
  result: AnalysisResult;
  questionText: string;
  studentAnswer: string;
  correctAnswer: string;
}

export default function AnalysisResultCard({
  result,
  questionText,
  studentAnswer,
  correctAnswer,
}: AnalysisResultCardProps) {
  const config = ERROR_TYPE_CONFIG[result.errorType];

  return (
    <Card className="p-6 animate-slide-up">
      <div className="flex items-center gap-2 mb-6">
        <AlertCircle className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold text-text-primary">分析结果</h2>
      </div>

      <div className="mb-6">
        <Tag type={result.errorType} size="md">
          {config.label}
        </Tag>
      </div>

      <div className="space-y-4">
        <div className="bg-gray-50 rounded-xl p-4">
          <p className="text-xs text-text-secondary mb-1">原题目</p>
          <p className="text-sm text-text-primary">{questionText}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-warning/5 rounded-xl p-4 border border-warning/20">
            <p className="text-xs text-warning font-medium mb-1">你的答案</p>
            <p className="text-sm text-text-primary">{studentAnswer}</p>
          </div>
          <div className="bg-success/5 rounded-xl p-4 border border-success/20">
            <p className="text-xs text-success font-medium mb-1">正确答案</p>
            <p className="text-sm text-text-primary">{correctAnswer}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
            <Lightbulb className="w-4 h-4 text-accent" />
          </div>
          <div>
            <h3 className="font-medium text-text-primary mb-1">根因分析</h3>
            <p className="text-sm text-text-secondary leading-relaxed">{result.rootCause}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-text-primary mb-2">相关知识点</h3>
            <div className="flex flex-wrap gap-2">
              {result.relatedConcepts.map((concept, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-100">
        <h3 className="font-medium text-text-primary mb-3">改进建议</h3>
        <ul className="space-y-2">
          {result.suggestions.map((suggestion, index) => (
            <li key={index} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
              <span className="text-sm text-text-secondary">{suggestion}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
import { useState } from 'react';
import { Send, FileText } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface InputCardProps {
  onAnalyze: (question: string, studentAnswer: string, correctAnswer: string) => void;
  isAnalyzing: boolean;
}

export default function InputCard({ onAnalyze, isAnalyzing }: InputCardProps) {
  const [questionText, setQuestionText] = useState('');
  const [studentAnswer, setStudentAnswer] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('');

  const isDisabled = !questionText.trim() || !studentAnswer.trim() || !correctAnswer.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isDisabled && !isAnalyzing) {
      onAnalyze(questionText, studentAnswer, correctAnswer);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <FileText className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold text-text-primary">输入题目信息</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            题目内容
          </label>
          <textarea
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="请输入题目内容..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
            rows={3}
            disabled={isAnalyzing}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              你的答案
            </label>
            <textarea
              value={studentAnswer}
              onChange={(e) => setStudentAnswer(e.target.value)}
              placeholder="请输入你写的答案..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
              rows={2}
              disabled={isAnalyzing}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              正确答案
            </label>
            <textarea
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
              placeholder="请输入正确答案..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-success focus:ring-2 focus:ring-success/20 outline-none transition-all resize-none"
              rows={2}
              disabled={isAnalyzing}
            />
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={isDisabled}
          loading={isAnalyzing}
        >
          <Send className="w-4 h-4" />
          开始分析
        </Button>
      </form>
    </Card>
  );
}
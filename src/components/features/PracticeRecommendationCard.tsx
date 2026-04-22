import { useState } from 'react';
import { Shuffle, Clock, Save, BookOpen } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Tag from '../ui/Tag';
import { PracticeRecommendation } from '../../types';
import { practiceRecommendations } from '../../data/practice';

interface PracticeRecommendationCardProps {
  recommendations: PracticeRecommendation[];
  onSave: () => void;
}

export default function PracticeRecommendationCard({
  recommendations,
  onSave,
}: PracticeRecommendationCardProps) {
  const [currentRecs, setCurrentRecs] = useState(recommendations);
  const [saved, setSaved] = useState(false);

  const handleRefresh = () => {
    const otherRecs = practiceRecommendations.filter(
      r => !currentRecs.some(cr => cr.id === r.id)
    );
    const shuffled = [...otherRecs].sort(() => Math.random() - 0.5);
    setCurrentRecs(shuffled.slice(0, 3));
  };

  const handleSave = () => {
    onSave();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Card className="p-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-secondary" />
          <h2 className="text-lg font-semibold text-text-primary">推荐练习</h2>
        </div>
        <Button variant="ghost" size="sm" onClick={handleRefresh}>
          <Shuffle className="w-4 h-4" />
          换一批
        </Button>
      </div>

      <div className="space-y-4">
        {currentRecs.map((rec) => (
          <div
            key={rec.id}
            className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <p className="text-sm text-text-primary flex-1">{rec.questionText}</p>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Tag type={rec.difficulty} size="sm">
                  {rec.difficulty === 'easy' ? '基础' : rec.difficulty === 'medium' ? '中等' : '困难'}
                </Tag>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs text-text-secondary">
                <Clock className="w-3 h-3" />
                <span>约 {rec.estimatedMinutes} 分钟</span>
              </div>
              <span className="text-xs text-text-secondary">{rec.questionType}</span>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {rec.relatedConcepts.slice(0, 2).map((concept, index) => (
                <span
                  key={index}
                  className="px-2 py-0.5 rounded bg-primary/5 text-primary/80 text-xs"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-100 flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={handleSave} disabled={saved}>
          <Save className="w-4 h-4" />
          {saved ? '已保存到错题本' : '保存到错题本'}
        </Button>
        <Button variant="ghost">复习知识点</Button>
      </div>
    </Card>
  );
}
import { useState } from 'react';
import { BookOpen, Trash2, RefreshCw, CheckCircle, Filter } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Tag from '../components/ui/Tag';
import { useAppContext } from '../context/AppContext';
import { ERROR_TYPE_CONFIG, ErrorType } from '../types';

const filterOptions: { value: ErrorType | 'all'; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'careless', label: '计算失误' },
  { value: 'concept', label: '概念混淆' },
  { value: 'knowledge', label: '知识点缺失' },
  { value: 'method', label: '方法不当' },
  { value: 'comprehension', label: '理解偏差' },
];

export default function WrongBookPage() {
  const { state, dispatch } = useAppContext();
  const [filter, setFilter] = useState<ErrorType | 'all'>('all');
  const [showMastered, setShowMastered] = useState(false);

  const filteredQuestions = state.wrongQuestions.filter(q => {
    if (!showMastered && q.status === 'mastered') return false;
    if (filter !== 'all' && q.errorType !== filter) return false;
    return true;
  });

  const handleDelete = (id: string) => {
    dispatch({ type: 'REMOVE_WRONG_QUESTION', payload: id });
  };

  const handleToggleStatus = (id: string) => {
    dispatch({ type: 'TOGGLE_STATUS', payload: id });
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">错题本</h1>
          <p className="text-text-secondary">共 {filteredQuestions.length} 道错题</p>
        </div>
        <Button
          variant={showMastered ? 'primary' : 'ghost'}
          onClick={() => setShowMastered(!showMastered)}
        >
          <CheckCircle className="w-4 h-4" />
          {showMastered ? '显示全部' : '隐藏已掌握'}
        </Button>
      </div>

      <Card className="p-4 mb-6">
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-text-secondary" />
          <span className="text-sm text-text-secondary">筛选:</span>
          {filterOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                filter === option.value
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </Card>

      {filteredQuestions.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-text-secondary" />
          </div>
          <h3 className="font-medium text-text-primary mb-2">暂无错题</h3>
          <p className="text-sm text-text-secondary mb-4">去分析几道错题吧</p>
          <Button onClick={() => window.location.href = '/analysis'}>开始分析</Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((question, index) => {
            const config = ERROR_TYPE_CONFIG[question.errorType];
            return (
              <Card key={question.id} className="p-4 animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <p className="text-sm text-text-primary mb-2 line-clamp-2">{question.questionText}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag type={question.errorType} size="sm">
                        {config.label}
                      </Tag>
                      <Tag type={question.status} size="sm">
                        {question.status === 'mastered' ? '已掌握' : '未掌握'}
                      </Tag>
                      <span className="text-xs text-text-secondary">{formatDate(question.createdAt)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => handleToggleStatus(question.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        question.status === 'mastered'
                          ? 'bg-success/10 text-success hover:bg-success/20'
                          : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                      }`}
                      title={question.status === 'mastered' ? '标记为未掌握' : '标记为已掌握'}
                    >
                      <CheckCircle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(question.id)}
                      className="p-2 rounded-lg bg-gray-100 text-text-secondary hover:bg-warning/10 hover:text-warning transition-colors"
                      title="删除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-2 text-sm">
                  <div className="bg-warning/5 rounded-lg p-2 px-3">
                    <span className="text-xs text-warning">你的答案: </span>
                    <span className="text-text-primary">{question.studentAnswer}</span>
                  </div>
                  <div className="bg-success/5 rounded-lg p-2 px-3">
                    <span className="text-xs text-success">正确答案: </span>
                    <span className="text-text-primary">{question.correctAnswer}</span>
                  </div>
                </div>

                <details className="mt-3">
                  <summary className="text-xs text-primary cursor-pointer hover:text-primary/80">
                    查看根因分析与建议
                  </summary>
                  <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-text-secondary mb-1">根因分析</p>
                      <p className="text-sm text-text-primary">{question.rootCause}</p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {question.relatedConcepts.map((concept, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-primary/10 text-primary/80 text-xs">
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>
                </details>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
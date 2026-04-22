import { useState } from 'react';
import { Camera, Sparkles } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import InputCard from '../components/features/InputCard';
import AnalysisResultCard from '../components/features/AnalysisResultCard';
import PracticeRecommendationCard from '../components/features/PracticeRecommendationCard';
import { analyzeQuestion } from '../utils/analysis';
import { getRecommendationsByConcepts } from '../data/practice';
import { AnalysisResult, WrongQuestion, PracticeRecommendation } from '../types';
import { useAppContext } from '../context/AppContext';

export default function AnalysisPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [recommendations, setRecommendations] = useState<PracticeRecommendation[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<{ question: string; student: string; correct: string } | null>(null);
  const { dispatch } = useAppContext();

  const handleAnalyze = async (questionText: string, studentAnswer: string, correctAnswer: string) => {
    if (!questionText.trim() || !studentAnswer.trim() || !correctAnswer.trim()) {
      return;
    }

    setCurrentQuestion({ question: questionText, student: studentAnswer, correct: correctAnswer });
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setRecommendations([]);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const result = analyzeQuestion(questionText, studentAnswer, correctAnswer);
    setAnalysisResult(result);

    const recs = getRecommendationsByConcepts(result.relatedConcepts, 3);
    setRecommendations(recs);

    setIsAnalyzing(false);
  };

  const handleSaveToWrongBook = () => {
    if (!currentQuestion || !analysisResult) return;

    const newQuestion: WrongQuestion = {
      id: Date.now().toString(),
      questionText: currentQuestion.question,
      studentAnswer: currentQuestion.student,
      correctAnswer: currentQuestion.correct,
      errorType: analysisResult.errorType,
      rootCause: analysisResult.rootCause,
      relatedConcepts: analysisResult.relatedConcepts,
      suggestions: analysisResult.suggestions,
      createdAt: new Date(),
      status: 'unmastered',
    };

    dispatch({ type: 'ADD_WRONG_QUESTION', payload: newQuestion });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">错题分析</h1>
        <p className="text-text-secondary">输入你的错题，AI 将帮你找到错误根因</p>
      </div>

      <InputCard onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />

      {isAnalyzing && (
        <Card className="mt-6 p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-primary animate-pulse" />
          </div>
          <p className="text-text-secondary">AI 正在分析中...</p>
        </Card>
      )}

      {analysisResult && currentQuestion && (
        <div className="space-y-6 mt-6">
          <AnalysisResultCard
            result={analysisResult}
            questionText={currentQuestion.question}
            studentAnswer={currentQuestion.student}
            correctAnswer={currentQuestion.correct}
          />

          {recommendations.length > 0 && (
            <PracticeRecommendationCard
              recommendations={recommendations}
              onSave={() => handleSaveToWrongBook()}
            />
          )}
        </div>
      )}

      <Card className="mt-8 p-6 border-dashed border-2 border-gray-200 bg-gray-50/50">
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-3">
            <Camera className="w-6 h-6 text-text-secondary" />
          </div>
          <h3 className="font-medium text-text-primary mb-1">拍照上传</h3>
          <p className="text-sm text-text-secondary">拍一拍就能自动识别题目</p>
          <Button variant="ghost" size="sm" className="mt-3" disabled>
            即将上线
          </Button>
        </div>
      </Card>
    </div>
  );
}
import { BarChart3, TrendingUp, Target, Award } from 'lucide-react';
import Card from '../components/ui/Card';
import { useAppContext } from '../context/AppContext';
import { ERROR_TYPE_CONFIG } from '../types';
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

const CHART_COLORS = ['#F59E0B', '#8B5CF6', '#EF4444', '#3B82F6', '#10B981'];

export default function ProgressPage() {
  const { state } = useAppContext();
  const { learningProgress } = state;

  const pieData = Object.entries(learningProgress.errorTypeDistribution).map(([type, count]) => ({
    name: ERROR_TYPE_CONFIG[type as keyof typeof ERROR_TYPE_CONFIG].label,
    value: count,
    color: ERROR_TYPE_CONFIG[type as keyof typeof ERROR_TYPE_CONFIG].color,
  }));

  const radarData = Object.entries(learningProgress.conceptMastery).map(([concept, mastery]) => ({
    concept: concept.length > 6 ? concept.slice(0, 6) + '...' : concept,
    mastery,
  }));

  const masteryRate = Math.round(
    (learningProgress.masteredQuestions / learningProgress.totalQuestions) * 100
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">学习进度</h1>
        <p className="text-text-secondary">追踪你的进步，见证每一次成长</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{masteryRate}%</p>
              <p className="text-xs text-text-secondary">掌握率</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{learningProgress.totalQuestions}</p>
              <p className="text-xs text-text-secondary">总错题数</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
              <Award className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{learningProgress.masteredQuestions}</p>
              <p className="text-xs text-text-secondary">已掌握</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">
                {learningProgress.weeklyProgress[learningProgress.weeklyProgress.length - 1]?.correctRate}%
              </p>
              <p className="text-xs text-text-secondary">本周正确率</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">错误类型分布</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {pieData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-text-secondary">{item.name}</span>
                <span className="text-xs font-medium text-text-primary">({item.value})</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">进步趋势</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={learningProgress.weeklyProgress}>
                <XAxis
                  dataKey="week"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  domain={[0, 100]}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`${value}%`, '正确率']}
                />
                <Line
                  type="monotone"
                  dataKey="correctRate"
                  stroke="#6366F1"
                  strokeWidth={3}
                  dot={{ fill: '#6366F1', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: '#6366F1' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-xs text-text-secondary mt-2">
            正确率从 {learningProgress.weeklyProgress[0]?.correctRate}% 提升到{' '}
            {learningProgress.weeklyProgress[learningProgress.weeklyProgress.length - 1]?.correctRate}%
          </p>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-lg font-semibold text-text-primary mb-4">知识点掌握度</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis
                dataKey="concept"
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={{ fill: '#6B7280', fontSize: 10 }}
              />
              <Radar
                name="掌握度"
                dataKey="mastery"
                stroke="#8B5CF6"
                fill="#8B5CF6"
                fillOpacity={0.3}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => [`${value}%`, '掌握度']}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="mt-6 p-6 border-dashed border-2 border-gray-200 bg-gray-50/50">
        <div className="text-center">
          <h3 className="font-medium text-text-primary mb-2">学习目标</h3>
          <p className="text-sm text-text-secondary mb-4">设定每周目标，保持学习动力</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-text-secondary text-sm">
            <Target className="w-4 h-4" />
            即将上线
          </div>
        </div>
      </Card>
    </div>
  );
}
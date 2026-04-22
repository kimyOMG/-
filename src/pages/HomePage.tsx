import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import Button from '../components/ui/Button';
import FlowStepCard from '../components/features/FlowStepCard';
import FeatureCard from '../components/features/FeatureCard';
import DouyinLiveRecorder from '../components/features/DouyinLiveRecorder';
import { Upload, Brain, Target } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: '上传错题',
    description: '输入你的错题、你的答案和正确答案',
  },
  {
    icon: Brain,
    title: 'AI 深度分析',
    description: '找出错误根因，关联相关知识点',
  },
  {
    icon: Target,
    title: '精准练习',
    description: '获得针对性的练习推荐和复习方案',
  },
];

const features = [
  {
    icon: Brain,
    title: '错题根因分析',
    description: '不是简单地告诉你错了，而是分析你为什么错。是粗心？概念不清？还是方法不当？',
  },
  {
    icon: Target,
    title: '智能练习推荐',
    description: '根据你的错题类型，精准推荐相关练习题。练一道顶十道，不做无用功。',
  },
  {
    icon: Sparkles,
    title: '进步可视化',
    description: '追踪你的学习轨迹，用图表展示你的进步。看得见的成长，更有动力。',
  },
];

export default function HomePage() {
  return (
    <div className="pb-16">
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-16 sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            AI 驱动的学习复盘助手
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-6 animate-slide-up">
            做错的题，<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">才是最好的老师</span>
          </h1>
          
          <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
            做完题后不知道自己错在哪？不知道下一步该怎么练？
            <br />
            学后复盘帮你找到错题根因，给出精准练习方案。
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <Link to="/analysis">
              <Button size="lg" className="gap-2">
                开始复盘
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/wrong-book">
              <Button variant="ghost" size="lg">
                查看错题本
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">三步搞定错题复盘</h2>
            <p className="text-text-secondary">简单三步，让错题成为你进步的阶梯</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <FlowStepCard key={index} {...step} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 bg-gray-50/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">为什么选择学后复盘</h2>
            <p className="text-text-secondary">专为中学生设计的错题分析与练习推荐工具</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">准备好开始了吗？</h2>
          <p className="text-text-secondary mb-8">
            只需输入一道错题，就能获得专业的分析与练习建议
          </p>
          <Link to="/analysis">
            <Button size="lg" className="gap-2">
              立即开始复盘
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 bg-gray-50/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">抖音直播录制</h2>
            <p className="text-text-secondary">自动检测直播状态并录制</p>
          </div>

          <DouyinLiveRecorder />
        </div>
      </section>
    </div>
  );
}
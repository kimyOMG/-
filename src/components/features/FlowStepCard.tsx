import { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

interface FlowStepCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export default function FlowStepCard({ icon: Icon, title, description, index }: FlowStepCardProps) {
  return (
    <div className="relative group">
      <div className="bg-surface rounded-2xl border border-gray-100 p-6 text-center shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Icon className="w-8 h-8 text-primary" />
        </div>
        
        <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary text-white text-sm font-bold mb-4">
          {index + 1}
        </div>
        
        <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
        <p className="text-text-secondary text-sm">{description}</p>
      </div>
      
      {index < 2 && (
        <div className="hidden sm:block absolute top-1/2 -right-3 transform -translate-y-1/2">
          <ArrowRight className="w-6 h-6 text-gray-300" />
        </div>
      )}
    </div>
  );
}
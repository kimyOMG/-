import React from 'react';
import { ErrorType, ERROR_TYPE_CONFIG } from '../../types';

interface TagProps {
  type: ErrorType | 'success' | 'easy' | 'medium' | 'hard' | 'mastered' | 'unmastered';
  children: React.ReactNode;
  size?: 'sm' | 'md';
}

export default function Tag({ type, children, size = 'md' }: TagProps) {
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
  };

  const colorMap: Record<string, { color: string; bgColor: string }> = {
    careless: { color: '#F59E0B', bgColor: '#FEF3C7' },
    concept: { color: '#8B5CF6', bgColor: '#EDE9FE' },
    knowledge: { color: '#EF4444', bgColor: '#FEE2E2' },
    method: { color: '#3B82F6', bgColor: '#DBEAFE' },
    comprehension: { color: '#10B981', bgColor: '#D1FAE5' },
    success: { color: '#10B981', bgColor: '#D1FAE5' },
    easy: { color: '#10B981', bgColor: '#D1FAE5' },
    medium: { color: '#F59E0B', bgColor: '#FEF3C7' },
    hard: { color: '#EF4444', bgColor: '#FEE2E2' },
    mastered: { color: '#10B981', bgColor: '#D1FAE5' },
    unmastered: { color: '#6B7280', bgColor: '#F3F4F6' },
  };

  const config = colorMap[type] || { color: '#6B7280', bgColor: '#F3F4F6' };

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${sizes[size]}`}
      style={{ color: config.color, backgroundColor: config.bgColor }}
    >
      {children}
    </span>
  );
}
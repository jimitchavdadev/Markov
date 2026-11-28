"use client";

import React from 'react';
import { useTheme } from './theme-context';

export interface ThemeToggleProps {
  className?: string;
  variant?: 'pill' | 'icon';
}

export function ThemeToggle({ className = '', variant = 'pill' }: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme();

  if (variant === 'icon') {
    return (
      <button
        onClick={toggleTheme}
        aria-label="Toggle Dark / Light Theme"
        className={`p-1.5 rounded border border-slate-700/60 bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors ${className}`}
      >
        {resolvedTheme === 'dark' ? '🌙' : '☀️'}
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded border transition-colors ${
        resolvedTheme === 'dark'
          ? 'bg-slate-900 text-emerald-400 border-slate-700 hover:border-slate-600'
          : 'bg-white text-emerald-600 border-slate-300 hover:border-slate-400'
      } ${className}`}
    >
      <span>{resolvedTheme === 'dark' ? '🌙 Dark' : '☀️ Light'}</span>
    </button>
  );
}

import React from 'react';
import { Plus } from 'lucide-react';
import { AppView } from '../types/orthography';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  mistakeCount: number;
  onBrandClick: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onNavigate,
  mistakeCount,
  onBrandClick,
}) => {
  const navItems: { id: AppView; label: string }[] = [
    { id: 'practice', label: 'Тренировка' },
    {
      id: 'mistakes',
      label: mistakeCount > 0 ? `Ошибки (${mistakeCount})` : 'Ошибки',
    },
    { id: 'dictionary', label: 'Словарь' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-[#070A11]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line brand wordmark (1 click -> practice, 4 clicks -> admin PIN) */}
        <button
          type="button"
          onClick={onBrandClick}
          className="font-display text-lg font-bold tracking-tight text-slate-50 transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 whitespace-nowrap shrink-0 cursor-pointer select-none"
        >
          Орфографика
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 ${
                  isActive
                    ? 'text-slate-50 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-sky-400'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('add')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
              activeView === 'add'
                ? 'bg-sky-400 text-slate-950'
                : 'bg-sky-500/15 text-sky-300 border border-sky-400/30 hover:bg-sky-500/25'
            }`}
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Добавить</span>
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Мобильная навигация"
        className="flex md:hidden items-center justify-center gap-6 border-t border-slate-800/60 px-4 py-2 text-xs font-medium"
      >
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'text-sky-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};

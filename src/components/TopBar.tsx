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
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#070A11]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line brand wordmark (1 click -> practice, 4 clicks -> admin auth) */}
        <button
          type="button"
          onClick={onBrandClick}
          className="font-display inline-flex min-h-[40px] items-center px-1 text-lg font-bold tracking-tight text-slate-50 transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 whitespace-nowrap shrink-0 cursor-pointer select-none touch-manipulation"
        >
          Орфографика
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-4 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative inline-flex min-h-[40px] items-center px-3 py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 ${
                  isActive
                    ? 'text-slate-50 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-sky-400'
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
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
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

      {/* Full-width mobile navigation row with generous 44px tap targets */}
      <nav
        aria-label="Мобильная навигация"
        className="grid md:hidden grid-cols-3 gap-1.5 border-t border-slate-800/60 px-3 py-1.5 text-xs font-medium"
      >
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-2 py-2.5 text-center leading-tight transition-colors whitespace-nowrap cursor-pointer select-none touch-manipulation ${
                isActive
                  ? 'border border-sky-400/30 bg-sky-500/15 text-sky-300 font-semibold'
                  : 'border border-transparent text-slate-300 active:bg-slate-800/70'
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

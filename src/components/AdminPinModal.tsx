import React, { useEffect, useState } from 'react';
import { User, signInWithPopup, signOut } from 'firebase/auth';
import { AlertCircle, Lock, LogOut, ShieldCheck, X } from 'lucide-react';
import { auth, googleProvider, isAdminUser } from '../firebase';

interface AdminPinModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  isAdmin: boolean;
  onUnlock: () => void;
  onSignOut: () => Promise<void>;
}

function formatAuthError(error: unknown): string {
  const code =
    error && typeof error === 'object' && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Окно входа было закрыто. Попробуйте снова.';
    case 'auth/cancelled-popup-request':
      return 'Вход отменён. Нажмите кнопку ещё раз.';
    case 'auth/popup-blocked':
      return 'Браузер заблокировал всплывающее окно. Разрешите всплывающие окна для этого сайта.';
    case 'auth/unauthorized-domain':
      return 'Этот домен ещё не добавлен в Firebase Authentication → Settings → Authorized domains.';
    case 'auth/network-request-failed':
      return 'Ошибка сети. Проверьте подключение к интернету.';
    default:
      return 'Не удалось выполнить вход через Google. Попробуйте ещё раз.';
  }
}

export const AdminPinModal: React.FC<AdminPinModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  isAdmin,
  onUnlock,
  onSignOut,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setError(null);
      setIsBusy(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    if (isBusy) return;
    setError(null);
    setIsBusy(true);
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      if (isAdminUser(credential.user)) {
        onUnlock();
      } else {
        const deniedEmail = credential.user.email ?? 'выбранного аккаунта';
        setError(`У аккаунта ${deniedEmail} нет прав администратора.`);
      }
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setIsBusy(false);
    }
  };

  const handleSwitchAccount = async () => {
    if (isBusy) return;
    setError(null);
    setIsBusy(true);
    try {
      await signOut(auth);
      await onSignOut();
    } catch {
      setError('Не удалось выйти из аккаунта.');
    } finally {
      setIsBusy(false);
    }
  };

  const isDeniedUser = Boolean(currentUser && !isAdmin);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-auth-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-slate-800 bg-[#101622] p-6 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
            <Lock className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <h2 id="admin-auth-title">Панель администратора</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          Вход защищён проверкой почты на сервере Firebase. Доступ открыт только
          подтверждённым аккаунтам администратора.
        </p>

        {isAdmin && currentUser && (
          <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-emerald-400"
              aria-hidden="true"
            />
            <span className="truncate">Выполнен вход: {currentUser.email}</span>
          </div>
        )}

        {isDeniedUser && currentUser && !error && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
              aria-hidden="true"
            />
            <span>
              У аккаунта <strong className="font-semibold">{currentUser.email}</strong>{' '}
              нет прав администратора. Выйдите и выберите разрешённую почту.
            </span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
              aria-hidden="true"
            />
            <span>{error}</span>
          </div>
        )}

        <div className="mt-5 flex flex-col gap-2.5">
          {isAdmin ? (
            <button
              type="button"
              onClick={onUnlock}
              className="w-full rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer"
            >
              Открыть панель администратора
            </button>
          ) : (
            <button
              type="button"
              disabled={isBusy}
              onClick={() => void handleGoogleSignIn()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:opacity-60 cursor-pointer"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M21.35 11.1h-9.18v2.73h5.51c-.24 1.27-.96 2.34-2.05 3.06v2.54h3.32c1.94-1.79 3.05-4.42 3.05-7.55 0-.59-.05-1.18-.15-1.78z"
                />
                <path
                  fill="currentColor"
                  d="M12.17 21c2.77 0 5.09-.92 6.79-2.48l-3.32-2.54c-.92.62-2.1.99-3.47.99-2.67 0-4.93-1.8-5.74-4.22H3.01v2.62C4.7 18.73 8.17 21 12.17 21z"
                />
                <path
                  fill="currentColor"
                  d="M6.43 12.75a5.4 5.4 0 0 1 0-3.5V6.63H3.01a9 9 0 0 0 0 8.74l3.42-2.62z"
                />
                <path
                  fill="currentColor"
                  d="M12.17 5.03c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.25 1.98 14.93 1 12.17 1 8.17 1 4.7 3.27 3.01 6.63l3.42 2.62c.81-2.42 3.07-4.22 5.74-4.22z"
                />
              </svg>
              <span>
                {isBusy ? 'Выполняется вход...' : 'Войти через Google'}
              </span>
            </button>
          )}

          {currentUser && (
            <button
              type="button"
              disabled={isBusy}
              onClick={() => void handleSwitchAccount()}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-[#0B101A] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-slate-100 disabled:opacity-60 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Выйти из аккаунта</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl px-4 py-2 text-xs font-medium text-slate-400 transition-colors hover:text-slate-200 cursor-pointer"
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
};

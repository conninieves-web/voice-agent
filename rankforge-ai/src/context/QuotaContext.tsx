import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { doc, getDoc, setDoc, increment, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth, type UserLevel } from './AuthContext';

// Quota limits per plan
const QUOTA_LIMITS: Record<UserLevel, { daily: number; weekly: number; aiTokensDaily: number }> = {
  free: { daily: 10, weekly: 50, aiTokensDaily: 5000 },
  professional: { daily: 50, weekly: 300, aiTokensDaily: 50000 },
  enterprise: { daily: 200, weekly: 1200, aiTokensDaily: 200000 },
  lifetime: { daily: 500, weekly: 3000, aiTokensDaily: 500000 },
  admin: { daily: 9999, weekly: 99999, aiTokensDaily: 9999999 },
};

const QUOTA_THRESHOLD = 0.95; // 95% - stop tasks at this level

interface QuotaState {
  dailyUsed: number;
  dailyLimit: number;
  weeklyUsed: number;
  weeklyLimit: number;
  aiTokensUsed: number;
  aiTokensLimit: number;
  lastResetDaily: string; // ISO date
  lastResetWeekly: string; // ISO date (Monday)
}

interface QuotaContextType {
  quota: QuotaState | null;
  loading: boolean;
  isQuotaExhausted: boolean;
  quotaPercentDaily: number;
  quotaPercentWeekly: number;
  consumeQuota: (type: 'audit' | 'ai', amount?: number) => Promise<boolean>;
  canPerformAction: () => boolean;
  getQuotaWarning: () => string | null;
}

const QuotaContext = createContext<QuotaContextType | null>(null);

function getTodayISO(): string {
  return new Date().toISOString().split('T')[0];
}

function getWeekStartISO(): string {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(now.setDate(diff));
  return monday.toISOString().split('T')[0];
}

export function QuotaProvider({ children }: { children: ReactNode }) {
  const { user, profile } = useAuth();
  const [quota, setQuota] = useState<QuotaState | null>(null);
  const [loading, setLoading] = useState(true);

  const level = profile?.level ?? 'free';
  const limits = QUOTA_LIMITS[level];

  // Load quota from Firestore
  useEffect(() => {
    if (!user) {
      setQuota(null);
      setLoading(false);
      return;
    }

    async function loadQuota() {
      const quotaRef = doc(db, 'usageLimits', user!.uid);
      const snap = await getDoc(quotaRef);
      const today = getTodayISO();
      const weekStart = getWeekStartISO();

      if (!snap.exists()) {
        const initial: QuotaState = {
          dailyUsed: 0,
          dailyLimit: limits.daily,
          weeklyUsed: 0,
          weeklyLimit: limits.weekly,
          aiTokensUsed: 0,
          aiTokensLimit: limits.aiTokensDaily,
          lastResetDaily: today,
          lastResetWeekly: weekStart,
        };
        await setDoc(quotaRef, { ...initial, updatedAt: serverTimestamp() });
        setQuota(initial);
      } else {
        const data = snap.data() as QuotaState;
        // Reset daily if new day
        if (data.lastResetDaily !== today) {
          data.dailyUsed = 0;
          data.aiTokensUsed = 0;
          data.lastResetDaily = today;
        }
        // Reset weekly if new week
        if (data.lastResetWeekly !== weekStart) {
          data.weeklyUsed = 0;
          data.lastResetWeekly = weekStart;
        }
        data.dailyLimit = limits.daily;
        data.weeklyLimit = limits.weekly;
        data.aiTokensLimit = limits.aiTokensDaily;
        setQuota(data);
      }
      setLoading(false);
    }

    loadQuota();
  }, [user, limits]);

  const quotaPercentDaily = quota ? quota.dailyUsed / quota.dailyLimit : 0;
  const quotaPercentWeekly = quota ? quota.weeklyUsed / quota.weeklyLimit : 0;
  const isQuotaExhausted = quotaPercentDaily >= QUOTA_THRESHOLD || quotaPercentWeekly >= QUOTA_THRESHOLD;

  const canPerformAction = useCallback((): boolean => {
    if (!quota) return false;
    return quotaPercentDaily < QUOTA_THRESHOLD && quotaPercentWeekly < QUOTA_THRESHOLD;
  }, [quota, quotaPercentDaily, quotaPercentWeekly]);

  const getQuotaWarning = useCallback((): string | null => {
    if (!quota) return null;
    if (quotaPercentDaily >= QUOTA_THRESHOLD) {
      return `Daily quota 95% reached (${quota.dailyUsed}/${quota.dailyLimit}). Tasks paused until tomorrow.`;
    }
    if (quotaPercentWeekly >= QUOTA_THRESHOLD) {
      return `Weekly quota 95% reached (${quota.weeklyUsed}/${quota.weeklyLimit}). Tasks paused until next week.`;
    }
    if (quotaPercentDaily >= 0.8) {
      return `Daily quota at ${Math.round(quotaPercentDaily * 100)}% (${quota.dailyUsed}/${quota.dailyLimit})`;
    }
    if (quotaPercentWeekly >= 0.8) {
      return `Weekly quota at ${Math.round(quotaPercentWeekly * 100)}% (${quota.weeklyUsed}/${quota.weeklyLimit})`;
    }
    return null;
  }, [quota, quotaPercentDaily, quotaPercentWeekly]);

  const consumeQuota = useCallback(async (type: 'audit' | 'ai', amount = 1): Promise<boolean> => {
    if (!user || !quota) return false;
    if (!canPerformAction()) return false;

    const quotaRef = doc(db, 'usageLimits', user.uid);

    if (type === 'audit') {
      await setDoc(quotaRef, {
        dailyUsed: increment(1),
        weeklyUsed: increment(1),
        updatedAt: serverTimestamp(),
      }, { merge: true });

      setQuota((prev) => prev ? {
        ...prev,
        dailyUsed: prev.dailyUsed + 1,
        weeklyUsed: prev.weeklyUsed + 1,
      } : prev);
    } else {
      await setDoc(quotaRef, {
        aiTokensUsed: increment(amount),
        updatedAt: serverTimestamp(),
      }, { merge: true });

      setQuota((prev) => prev ? {
        ...prev,
        aiTokensUsed: prev.aiTokensUsed + amount,
      } : prev);
    }

    return true;
  }, [user, quota, canPerformAction]);

  return (
    <QuotaContext.Provider value={{
      quota,
      loading,
      isQuotaExhausted,
      quotaPercentDaily,
      quotaPercentWeekly,
      consumeQuota,
      canPerformAction,
      getQuotaWarning,
    }}>
      {children}
    </QuotaContext.Provider>
  );
}

export function useQuota() {
  const context = useContext(QuotaContext);
  if (!context) throw new Error('useQuota must be used within QuotaProvider');
  return context;
}

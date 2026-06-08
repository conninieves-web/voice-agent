import { useQuota } from '../context/QuotaContext';

export default function QuotaBar() {
  const { quota, quotaPercentDaily, quotaPercentWeekly, isQuotaExhausted, getQuotaWarning } = useQuota();

  if (!quota) return null;

  const warning = getQuotaWarning();

  return (
    <div className="glass-card p-4 mb-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-[#e2e8f0]">Usage Quota</h3>
        {isQuotaExhausted && (
          <span className="px-2 py-1 text-xs rounded-full bg-[#fb2c36]/20 text-[#fb2c36] font-medium">
            PAUSED
          </span>
        )}
      </div>

      {/* Daily Bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-[#94a3b8] mb-1">
          <span>Daily ({quota.dailyUsed}/{quota.dailyLimit})</span>
          <span>{Math.round(quotaPercentDaily * 100)}%</span>
        </div>
        <div className="h-2 bg-[#334155] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${Math.min(quotaPercentDaily * 100, 100)}%`,
              backgroundColor: quotaPercentDaily >= 0.95 ? '#fb2c36' : quotaPercentDaily >= 0.8 ? '#f99c00' : '#00bb7f',
            }}
          />
        </div>
      </div>

      {/* Weekly Bar */}
      <div className="mb-2">
        <div className="flex justify-between text-xs text-[#94a3b8] mb-1">
          <span>Weekly ({quota.weeklyUsed}/{quota.weeklyLimit})</span>
          <span>{Math.round(quotaPercentWeekly * 100)}%</span>
        </div>
        <div className="h-2 bg-[#334155] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${Math.min(quotaPercentWeekly * 100, 100)}%`,
              backgroundColor: quotaPercentWeekly >= 0.95 ? '#fb2c36' : quotaPercentWeekly >= 0.8 ? '#f99c00' : '#00bb7f',
            }}
          />
        </div>
      </div>

      {warning && (
        <p className="text-xs text-[#f99c00] mt-2">{warning}</p>
      )}
    </div>
  );
}

import { AlertTriangle, Shield, Flame } from 'lucide-react';
import type { MonthRisk } from '@/lib/ontology';

const CURRENT_MONTH = new Date().getMonth();

interface Props {
  calendar: MonthRisk[];
}

export function RiskCalendar({ calendar }: Props) {
  // Reorder starting from current month
  const reordered = [
    ...calendar.slice(CURRENT_MONTH),
    ...calendar.slice(0, CURRENT_MONTH),
  ];

  return (
    <div className="bg-griseus-card rounded-xl border border-griseus-border p-5 animate-fade-in-up">
      <h3 className="text-sm font-medium text-griseus-muted mb-4 uppercase tracking-wider flex items-center gap-2">
        <Flame className="w-4 h-4 text-orange-400" />
        Risk Takvimi — 12 Ay İleri Bakış
      </h3>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
        {reordered.map((m, i) => {
          const hasRisk = m.partsAtRisk.length > 0;
          const isHighSeason = m.seasonalIndex >= 1.3;
          const isCurrent = i === 0;

          return (
            <div
              key={m.month}
              className={`rounded-lg p-3 border transition-all ${
                isCurrent
                  ? 'border-griseus-accent bg-griseus-accent/10'
                  : hasRisk && isHighSeason
                  ? 'border-red-500/50 bg-red-500/5'
                  : hasRisk
                  ? 'border-orange-500/30 bg-orange-500/5'
                  : 'border-griseus-border bg-griseus-bg/30'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs font-bold ${isCurrent ? 'text-griseus-accent' : 'text-griseus-text'}`}>
                  {m.month}
                </span>
                {hasRisk ? (
                  <AlertTriangle className={`w-3 h-3 ${isHighSeason ? 'text-red-400' : 'text-orange-400'}`} />
                ) : (
                  <Shield className="w-3 h-3 text-green-400/50" />
                )}
              </div>

              <div className="text-[10px] text-griseus-muted mb-1">
                {m.seasonalIndex.toFixed(2)}×
              </div>

              {hasRisk ? (
                <div className="space-y-0.5">
                  {m.partsAtRisk.slice(0, 2).map((r) => (
                    <div key={r.part.code} className="text-[9px] text-orange-300 truncate">
                      {r.part.code}
                    </div>
                  ))}
                  {m.partsAtRisk.length > 2 && (
                    <div className="text-[9px] text-griseus-muted">+{m.partsAtRisk.length - 2} daha</div>
                  )}
                </div>
              ) : (
                <div className="text-[9px] text-green-400/60">Güvenli</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

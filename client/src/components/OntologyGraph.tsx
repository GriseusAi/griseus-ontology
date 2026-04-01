import { SEASONAL_DEMAND, SEASONAL_INDICES } from '@/data/elt-7-11';
import type { OntologySummary } from '@/lib/ontology';

const CURRENT_MONTH = new Date().getMonth();

interface Props {
  summary: OntologySummary;
}

export function OntologyGraph({ summary }: Props) {
  return (
    <div className="bg-griseus-card rounded-xl border border-griseus-border p-5 animate-fade-in-up gradient-border">
      <h3 className="text-sm font-medium text-griseus-muted mb-5 uppercase tracking-wider">
        Palantir Ontoloji — Bağlamsal Zeka
      </h3>

      {/* Ontology visualization */}
      <div className="relative mb-6">
        <svg viewBox="0 0 600 200" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
          {/* Product Node */}
          <rect x="230" y="10" width="140" height="50" rx="8" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
          <text x="300" y="32" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">ELT 7-11</text>
          <text x="300" y="48" textAnchor="middle" fill="#6b7280" fontSize="9">{summary.maxProducible} adet üretilebilir</text>

          {/* Season Node */}
          <rect x="450" y="80" width="130" height="50" rx="8" fill="#1a1a2e" stroke="#06b6d4" strokeWidth="2" />
          <text x="515" y="102" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">MEVSİM</text>
          <text x="515" y="118" textAnchor="middle" fill="#6b7280" fontSize="9">{summary.currentSeasonLabel}: {summary.currentSeasonIndex.toFixed(2)}×</text>

          {/* Parts Node */}
          <rect x="20" y="80" width="130" height="50" rx="8" fill="#1a1a2e" stroke="#22c55e" strokeWidth="2" />
          <text x="85" y="102" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="600">{summary.totalParts} PARÇA</text>
          <text x="85" y="118" textAnchor="middle" fill="#6b7280" fontSize="9">{summary.criticalParts} kritik</text>

          {/* Supplier Node */}
          <rect x="230" y="150" width="140" height="40" rx="8" fill="#1a1a2e" stroke="#f97316" strokeWidth="2" />
          <text x="300" y="170" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="600">TEDARİKÇİ: Çukurova Isı</text>

          {/* Connections */}
          <line x1="150" y1="105" x2="230" y2="45" stroke="#4b5563" strokeWidth="1.5" strokeDasharray="4" />
          <line x1="370" y1="45" x2="450" y2="95" stroke="#4b5563" strokeWidth="1.5" strokeDasharray="4" />
          <line x1="85" y1="130" x2="230" y2="165" stroke="#4b5563" strokeWidth="1.5" strokeDasharray="4" />
          <line x1="300" y1="60" x2="300" y2="150" stroke="#4b5563" strokeWidth="1" strokeDasharray="4" />

          {/* Labels on connections */}
          <text x="175" y="68" textAnchor="middle" fill="#4b5563" fontSize="8" transform="rotate(-25, 175, 68)">BOM/Reçete</text>
          <text x="425" y="63" textAnchor="middle" fill="#4b5563" fontSize="8" transform="rotate(25, 425, 63)">talep_paterni</text>
          <text x="145" y="155" textAnchor="middle" fill="#4b5563" fontSize="8" transform="rotate(15, 145, 155)">supplied_by</text>
        </svg>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <StatBox label="Toplam Parça" value={summary.totalParts} color="text-white" />
        <StatBox label="Kritik Parça" value={summary.criticalParts} color="text-red-400" />
        <StatBox label="Kış Riski" value={summary.winterRiskParts} color="text-orange-400" />
        <StatBox label="Ort. Gün Farkı" value={`+${summary.avgDaysDifference}g`} color="text-green-400" />
      </div>

      {/* Seasonal runway */}
      <div>
        <h4 className="text-xs text-griseus-muted font-medium mb-3">12-AY MEVSİMSEL PİST</h4>
        <div className="flex gap-1">
          {SEASONAL_DEMAND.labels.map((label, i) => {
            const idx = (CURRENT_MONTH + i) % 12;
            const index = SEASONAL_INDICES[idx];
            const height = Math.max(12, index * 40);
            const isCurrent = i === 0;

            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className={`w-full rounded-t transition-all ${
                    index >= 1.3
                      ? 'bg-red-500/60'
                      : index >= 0.8
                      ? 'bg-orange-500/40'
                      : 'bg-green-500/30'
                  } ${isCurrent ? 'ring-1 ring-griseus-accent' : ''}`}
                  style={{ height: `${height}px` }}
                />
                <span className={`text-[9px] ${isCurrent ? 'text-griseus-accent font-bold' : 'text-griseus-muted'}`}>
                  {SEASONAL_DEMAND.labels[idx]}
                </span>
                <span className="text-[8px] text-griseus-muted">{index.toFixed(1)}×</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Key insight */}
      <div className="mt-4 p-3 bg-griseus-accent/5 rounded-lg border border-griseus-accent/20">
        <p className="text-xs text-griseus-text leading-relaxed">
          <span className="text-griseus-accent font-semibold">Ontoloji İçgörüsü:</span>{' '}
          Düz model "rahat" diyor, ontoloji "şimdi rahat ama{' '}
          <span className="text-orange-400 font-medium">{summary.nextPeakMonth}</span>'a hazırlan" diyor.
          Ortalama <span className="text-green-400 font-medium">+{summary.avgDaysDifference} gün</span> fark var
          çünkü düşük sezondayız. Ama bu{' '}
          <span className="text-red-400 font-medium">sahte güvenlik</span> —
          kış geldiğinde tüketim {(SEASONAL_INDICES[0] / SEASONAL_INDICES[CURRENT_MONTH]).toFixed(1)}× artacak.
        </p>
      </div>
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: number | string; color: string }) {
  return (
    <div className="bg-griseus-bg/50 rounded-lg p-3 text-center">
      <div className={`text-xl font-bold ${color}`}>{value}</div>
      <div className="text-[10px] text-griseus-muted mt-0.5">{label}</div>
    </div>
  );
}

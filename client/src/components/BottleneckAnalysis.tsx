import type { OntologyResult } from '@/lib/ontology';

interface Props {
  results: OntologyResult[];
}

export function BottleneckAnalysis({ results }: Props) {
  // Top 10 bottlenecks = parts that can produce the fewest units
  const bottlenecks = results
    .filter(r => !r.part.isYariMamul && r.part.bomQty > 0)
    .map(r => ({
      ...r,
      maxProducible: Math.floor(r.part.stock / r.part.bomQty),
    }))
    .sort((a, b) => a.maxProducible - b.maxProducible)
    .slice(0, 10);

  const maxVal = bottlenecks.length > 0 ? bottlenecks[bottlenecks.length - 1].maxProducible : 1;

  return (
    <div className="bg-griseus-card rounded-xl border border-griseus-border p-5 animate-fade-in-up">
      <h3 className="text-sm font-medium text-griseus-muted mb-4 uppercase tracking-wider">
        Darboğaz Analizi — İlk 10
      </h3>

      <div className="space-y-2">
        {bottlenecks.map((b, i) => {
          const pct = (b.maxProducible / maxVal) * 100;
          const isFirst = i === 0;

          return (
            <div key={b.part.code} className="group">
              <div className="flex items-center gap-3">
                <span className="text-xs text-griseus-muted w-5 text-right">#{i + 1}</span>
                <span className="text-xs font-mono text-griseus-muted w-14">{b.part.code}</span>
                <div className="flex-1 relative">
                  <div className="h-7 bg-griseus-border/30 rounded overflow-hidden">
                    <div
                      className={`h-full rounded transition-all duration-500 flex items-center px-2 ${
                        isFirst
                          ? 'bg-gradient-to-r from-red-500/80 to-red-400/60'
                          : i < 3
                          ? 'bg-gradient-to-r from-orange-500/60 to-orange-400/40'
                          : 'bg-gradient-to-r from-green-500/40 to-green-400/20'
                      }`}
                      style={{ width: `${pct}%` }}
                    >
                      <span className="text-xs text-white truncate">{b.part.name}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right w-16">
                  <span
                    className={`font-mono font-bold text-sm ${
                      isFirst ? 'text-red-400' : i < 3 ? 'text-orange-400' : 'text-green-400'
                    }`}
                  >
                    {b.maxProducible}
                  </span>
                </div>
              </div>
              {b.part.isYariMamul && (
                <div className="ml-8 mt-0.5">
                  <span className="text-[10px] text-orange-400">
                    YARI MAMÜL — alt bileşenlerden {b.maxProducible} adet üretilebilir
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

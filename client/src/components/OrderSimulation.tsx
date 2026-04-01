import { useState, useMemo } from 'react';
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { PARTS } from '@/data/elt-7-11';
import { simulateOrder } from '@/lib/ontology';

const PRESETS = [50, 100, 222, 200, 500];

export function OrderSimulation() {
  const [quantity, setQuantity] = useState(222);
  const [inputValue, setInputValue] = useState('222');

  const result = useMemo(() => simulateOrder(PARTS, quantity), [quantity]);

  const handleSimulate = () => {
    const num = parseInt(inputValue);
    if (!isNaN(num) && num > 0) setQuantity(num);
  };

  return (
    <div className="bg-griseus-card rounded-xl border border-griseus-border p-5 animate-fade-in-up">
      <h3 className="text-sm font-medium text-griseus-muted mb-4 uppercase tracking-wider">
        Sipariş Simülasyonu
      </h3>

      <p className="text-xs text-griseus-muted mb-3">Kaç adet üretmek istiyorsun?</p>

      <div className="flex gap-2 mb-3">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSimulate()}
          className="flex-1 bg-griseus-bg border border-griseus-border rounded-lg px-4 py-2.5 text-white text-lg font-mono focus:outline-none focus:border-griseus-accent transition"
        />
        <button
          onClick={handleSimulate}
          className="px-5 py-2.5 bg-griseus-accent hover:bg-griseus-accent/80 text-white rounded-lg font-medium text-sm transition"
        >
          Simüle Et
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        {PRESETS.map((p) => (
          <button
            key={p}
            onClick={() => { setQuantity(p); setInputValue(String(p)); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              quantity === p
                ? 'bg-griseus-accent text-white'
                : 'bg-griseus-border text-griseus-muted hover:text-white'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Result */}
      <div
        className={`rounded-lg p-4 border ${
          result.canProduce
            ? 'bg-green-500/5 border-green-500/30'
            : 'bg-red-500/5 border-red-500/30'
        }`}
      >
        <div className="flex items-center gap-2 mb-2">
          {result.canProduce ? (
            <>
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <span className="text-green-400 font-medium">
                EVET — {quantity} adet üretilebilir
              </span>
            </>
          ) : (
            <>
              <XCircle className="w-5 h-5 text-red-400" />
              <span className="text-red-400 font-medium">
                HAYIR — Maksimum{' '}
                {result.bottlenecks.length > 0 ? result.bottlenecks[0].maxProducible : 0} adet
              </span>
            </>
          )}
        </div>

        {/* Seasonal context */}
        <div className="text-xs text-griseus-muted mt-2 flex items-center gap-1">
          <AlertTriangle className="w-3 h-3" />
          Mevsimsel bağlam: {result.seasonalContext.currentMonth} ayında günlük talep{' '}
          {result.seasonalContext.adjustedDailyDemand.toFixed(2)} adet ({result.seasonalContext.seasonalIndex.toFixed(2)}×).
          Tahmini karşılama süresi: {Math.ceil(result.seasonalContext.daysToFulfill)} gün.
        </div>
      </div>

      {/* Material needs (top 8) */}
      {!result.canProduce && result.bottlenecks.length > 0 && (
        <div className="mt-4">
          <h4 className="text-xs text-griseus-muted font-medium mb-2">Eksik Malzemeler</h4>
          <div className="space-y-1">
            {result.bottlenecks.slice(0, 5).map((b) => (
              <div
                key={b.part.code}
                className="flex items-center justify-between text-xs bg-red-500/5 rounded px-3 py-2 border border-red-500/10"
              >
                <span className="text-griseus-text">
                  <span className="font-mono text-griseus-muted">{b.part.code}</span>{' '}
                  {b.part.name}
                </span>
                <span className="text-red-400 font-mono">-{b.deficit} eksik</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Surplus parts (top 8) */}
      <div className="mt-4">
        <h4 className="text-xs text-griseus-muted font-medium mb-2">Malzeme İhtiyacı</h4>
        <div className="space-y-1 max-h-[200px] overflow-y-auto">
          {result.materialNeeds.slice(0, 10).map((m) => (
            <div
              key={m.part.code}
              className="flex items-center justify-between text-xs bg-griseus-bg/50 rounded px-3 py-2"
            >
              <span className="text-griseus-text">
                <span className="font-mono text-griseus-muted">{m.part.code}</span>{' '}
                {m.part.name}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-griseus-muted">İhtiyaç: {m.needed}</span>
                <span className={m.surplus >= 0 ? 'text-green-400' : 'text-red-400'}>
                  {m.surplus >= 0 ? `${m.surplus} fazla` : `${Math.abs(m.surplus)} eksik`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

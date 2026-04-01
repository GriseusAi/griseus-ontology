import { useState } from 'react';
import { ArrowUpDown, AlertTriangle, TrendingUp, TrendingDown, Minus, ChevronDown, ChevronUp } from 'lucide-react';
import type { OntologyResult } from '@/lib/ontology';

interface Props {
  results: OntologyResult[];
}

const statusColors: Record<string, string> = {
  'KRİTİK': 'bg-red-500/20 text-red-400 animate-pulse-glow',
  'NEGATİF': 'bg-red-500/10 text-red-300',
  'YETERLİ': 'bg-yellow-500/10 text-yellow-400',
  'BOL': 'bg-green-500/10 text-green-400',
};

const riskColors: Record<string, string> = {
  'KRİTİK': 'text-red-400',
  'YÜKSEK': 'text-orange-400',
  'ORTA': 'text-yellow-400',
  'DÜŞÜK': 'text-green-400',
};

export function ConsumptionTable({ results }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const criticalCount = results.filter(r => r.seasonalStatus === 'KRİTİK').length;
  const winterRiskCount = results.filter(r => r.winterStressTest).length;
  const displayed = showAll ? results : results.slice(0, 25);

  return (
    <div className="bg-griseus-card rounded-xl border border-griseus-border animate-fade-in-up">
      {/* Header */}
      <div className="px-5 py-4 border-b border-griseus-border flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-griseus-muted uppercase tracking-wider">
            Tüketim İstihbaratı — Palantir Ontoloji
          </h3>
          <p className="text-xs text-griseus-muted mt-1">
            Mevsimsel forward-walk algoritması ile hesaplanmış stok süreleri
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs px-2 py-1 rounded bg-griseus-border text-griseus-text">
            0.77 adet/gün satış
          </span>
          {criticalCount > 0 && (
            <span className="text-xs px-2 py-1 rounded bg-red-500/20 text-red-400 font-medium">
              {criticalCount} KRİTİK
            </span>
          )}
          {winterRiskCount > 0 && (
            <span className="text-xs px-2 py-1 rounded bg-orange-500/20 text-orange-400 font-medium">
              {winterRiskCount} Kış Riski
            </span>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-griseus-muted uppercase border-b border-griseus-border">
              <th className="text-left px-5 py-3">Kod</th>
              <th className="text-left px-3 py-3">Bileşen</th>
              <th className="text-right px-3 py-3">Tüketim/Gün</th>
              <th className="text-right px-3 py-3">
                <span className="flex items-center justify-end gap-1">
                  Eski Gün <ArrowUpDown className="w-3 h-3" />
                </span>
              </th>
              <th className="text-right px-3 py-3">
                <span className="flex items-center justify-end gap-1 text-griseus-accent">
                  Yeni Gün <TrendingUp className="w-3 h-3" />
                </span>
              </th>
              <th className="text-right px-3 py-3">Fark</th>
              <th className="text-right px-3 py-3">Bitiş</th>
              <th className="text-center px-3 py-3">Sip. Nok.</th>
              <th className="text-center px-3 py-3">Trend</th>
              <th className="text-right px-5 py-3">Durum</th>
            </tr>
          </thead>
          <tbody>
            {displayed.map((r, i) => (
              <TableRow
                key={r.part.code}
                result={r}
                index={i}
                expanded={expanded === r.part.code}
                onToggle={() => setExpanded(expanded === r.part.code ? null : r.part.code)}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Show all toggle */}
      {results.length > 25 && (
        <div className="px-5 py-3 border-t border-griseus-border text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-xs text-griseus-accent hover:text-griseus-accent/80 transition"
          >
            {showAll ? `İlk 25'i göster` : `Tümünü göster (${results.length})`}
          </button>
        </div>
      )}
    </div>
  );
}

function TableRow({
  result: r,
  index,
  expanded,
  onToggle,
}: {
  result: OntologyResult;
  index: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  const diffSign = r.difference > 0 ? '+' : '';
  const diffColor = r.difference > 0 ? 'text-green-400' : r.difference < 0 ? 'text-red-400' : 'text-griseus-muted';

  return (
    <>
      <tr
        className={`border-b border-griseus-border/50 hover:bg-griseus-border/20 transition cursor-pointer animate-slide-in ${
          r.seasonalStatus === 'KRİTİK' ? 'bg-red-500/5' : ''
        }`}
        style={{ animationDelay: `${index * 20}ms` }}
        onClick={onToggle}
      >
        <td className="px-5 py-3 font-mono text-xs text-griseus-muted">{r.part.code}</td>
        <td className="px-3 py-3">
          <div className="flex items-center gap-2">
            <span className="text-griseus-text">{r.part.name}</span>
            {r.part.isYariMamul && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-400 font-medium">
                YARI MAMÜL
              </span>
            )}
            {r.winterStressTest && (
              <AlertTriangle className="w-3.5 h-3.5 text-orange-400" title="Kış riski" />
            )}
          </div>
        </td>
        <td className="px-3 py-3 text-right font-mono text-griseus-muted">{r.part.dailyRate.toFixed(2)}</td>
        <td className="px-3 py-3 text-right font-mono text-griseus-muted line-through opacity-50">
          {r.flatDays > 0 ? `${r.flatDays}g` : '—'}
        </td>
        <td className="px-3 py-3 text-right">
          <span className={`font-mono font-semibold ${r.seasonalDays === 0 ? 'text-red-400' : 'text-griseus-cyan'}`}>
            {r.seasonalDays > 0 ? `${r.seasonalDays}g` : '0g'}
          </span>
        </td>
        <td className={`px-3 py-3 text-right font-mono text-xs ${diffColor}`}>
          {r.flatDays > 0 ? `${diffSign}${r.difference}g` : '—'}
        </td>
        <td className="px-3 py-3 text-right text-xs">
          {r.depletion ? (
            <span className={riskColors[r.depletion.riskLevel]}>
              {r.depletion.monthName} {r.depletion.year}
            </span>
          ) : (
            '—'
          )}
        </td>
        <td className="px-3 py-3 text-center font-mono text-xs text-griseus-muted">
          {r.seasonalReorderPoint}
        </td>
        <td className="px-3 py-3 text-center">
          {r.difference > 10 ? (
            <TrendingUp className="w-4 h-4 text-green-400 mx-auto" />
          ) : r.difference < -10 ? (
            <TrendingDown className="w-4 h-4 text-red-400 mx-auto" />
          ) : (
            <Minus className="w-4 h-4 text-griseus-muted mx-auto" />
          )}
        </td>
        <td className="px-5 py-3 text-right">
          <span className={`text-xs px-2 py-1 rounded font-medium ${statusColors[r.seasonalStatus]}`}>
            {r.seasonalStatus}
          </span>
        </td>
      </tr>

      {/* Expanded detail row */}
      {expanded && (
        <tr className="bg-griseus-bg/50">
          <td colSpan={10} className="px-5 py-4">
            <PartDetail result={r} />
          </td>
        </tr>
      )}
    </>
  );
}

function PartDetail({ result: r }: { result: OntologyResult }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
      <div className="bg-griseus-card rounded-lg p-3 border border-griseus-border">
        <div className="text-griseus-muted mb-1">Mevcut Stok</div>
        <div className="text-lg font-bold text-white">{r.part.stock.toLocaleString()}</div>
        <div className="text-griseus-muted">adet</div>
      </div>
      <div className="bg-griseus-card rounded-lg p-3 border border-griseus-border">
        <div className="text-griseus-muted mb-1">Şu Anki Tüketim Hızı</div>
        <div className="text-lg font-bold text-griseus-cyan">{r.currentSeasonalRate.toFixed(2)}</div>
        <div className="text-griseus-muted">adet/gün (mevsimsel)</div>
      </div>
      <div className="bg-griseus-card rounded-lg p-3 border border-griseus-border">
        <div className="text-griseus-muted mb-1">Pik Sezon Tüketim</div>
        <div className="text-lg font-bold text-orange-400">{r.peakSeasonalRate.toFixed(2)}</div>
        <div className="text-griseus-muted">adet/gün (Oca)</div>
      </div>
      <div className="bg-griseus-card rounded-lg p-3 border border-griseus-border">
        <div className="text-griseus-muted mb-1">BOM Miktar</div>
        <div className="text-lg font-bold text-white">{r.part.bomQty}</div>
        <div className="text-griseus-muted">adet / ELT 7-11</div>
      </div>
      {r.depletion && (
        <div className="col-span-2 md:col-span-4 bg-griseus-card rounded-lg p-3 border border-griseus-border">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className={`w-4 h-4 ${riskColors[r.depletion.riskLevel]}`} />
            <span className={`font-medium ${riskColors[r.depletion.riskLevel]}`}>
              Stok Bitiş Analizi
            </span>
          </div>
          <p className="text-griseus-text">
            Bu parçanın stoğu <strong>{r.depletion.monthName} {r.depletion.year}</strong>'de tükenecek.
            {r.depletion.seasonalIndex >= 1.3
              ? ` Bu ay yüksek sezon (${r.depletion.seasonalIndex.toFixed(2)}×) — tedarik gecikme riski yüksek!`
              : ` Bu ay düşük sezon (${r.depletion.seasonalIndex.toFixed(2)}×) — tedarik riski düşük.`}
          </p>
          {r.winterStressTest && (
            <p className="text-orange-400 mt-1 font-medium">
              Kış stres testi: Bu parça kış zirvesinde tükenecek. Yaz aylarında sipariş verilmeli!
            </p>
          )}
        </div>
      )}
    </div>
  );
}

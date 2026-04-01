import { Package } from 'lucide-react';
import { PRODUCT } from '@/data/elt-7-11';
import type { OntologySummary } from '@/lib/ontology';

interface Props {
  summary: OntologySummary;
}

export function ProductionOverview({ summary }: Props) {
  return (
    <div className="bg-griseus-card rounded-xl border border-griseus-border p-5 animate-fade-in-up text-center">
      <h3 className="text-sm font-medium text-griseus-muted mb-3 uppercase tracking-wider">
        Mevcut Stokla Üretilebilir
      </h3>

      <div className="flex items-center justify-center gap-3 mb-2">
        <Package className="w-8 h-8 text-griseus-accent" />
        <span className="text-6xl font-black text-griseus-cyan tabular-nums">
          {summary.maxProducible}
        </span>
      </div>

      <p className="text-griseus-muted text-sm mb-3">adet {PRODUCT.code}</p>

      <div className="inline-block bg-griseus-bg rounded-lg px-4 py-2 text-xs text-griseus-muted">
        Darboğaz: {PRODUCT.bottleneck.part} — Paslanmaz Reflektör Tutucu ({PRODUCT.bottleneck.reason})
      </div>
    </div>
  );
}

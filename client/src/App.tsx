import { useMemo } from 'react';
import { Header } from '@/components/Header';
import { ProductionOverview } from '@/components/ProductionOverview';
import { SeasonalChart } from '@/components/SeasonalChart';
import { OrderSimulation } from '@/components/OrderSimulation';
import { BottleneckAnalysis } from '@/components/BottleneckAnalysis';
import { ConsumptionTable } from '@/components/ConsumptionTable';
import { OntologyGraph } from '@/components/OntologyGraph';
import { RiskCalendar } from '@/components/RiskCalendar';
import { PARTS } from '@/data/elt-7-11';
import { analyzeAllParts, getOntologySummary, generateRiskCalendar } from '@/lib/ontology';

export default function App() {
  const results = useMemo(() => analyzeAllParts(PARTS), []);
  const summary = useMemo(() => getOntologySummary(results), [results]);
  const calendar = useMemo(() => generateRiskCalendar(results), [results]);

  return (
    <div className="min-h-screen bg-griseus-bg">
      <Header />

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Top row: Production Overview + Seasonal Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <ProductionOverview summary={summary} />
            <OrderSimulation />
          </div>
          <div className="lg:col-span-2 space-y-6">
            <SeasonalChart />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BottleneckAnalysis results={results} />
              <OntologyGraph summary={summary} />
            </div>
          </div>
        </div>

        {/* Risk Calendar */}
        <RiskCalendar calendar={calendar} />

        {/* Full Consumption Table */}
        <ConsumptionTable results={results} />

        {/* Footer */}
        <footer className="text-center py-6 text-xs text-griseus-muted border-t border-griseus-border">
          <p>
            Griseus Ontoloji Motoru v1.0 — Palantir-Style Seasonal Intelligence
          </p>
          <p className="mt-1">
            ELT 7-11 | {PARTS.length} Parça | 3 Yıl Mevsimsel Veri | Forward-Walk Algoritması
          </p>
        </footer>
      </main>
    </div>
  );
}

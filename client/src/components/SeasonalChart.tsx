import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { SEASONAL_DEMAND, SEASONAL_INDICES } from '@/data/elt-7-11';

const CURRENT_MONTH = new Date().getMonth();

const chartData = SEASONAL_DEMAND.labels.map((label, i) => ({
  name: label,
  value: SEASONAL_DEMAND.monthly[i],
  index: SEASONAL_INDICES[i],
  isCurrent: i === CURRENT_MONTH,
}));

function getBarColor(index: number, isCurrent: boolean): string {
  if (isCurrent) return '#6366f1';
  if (index >= 1.3) return '#ef4444';
  if (index >= 0.8) return '#f97316';
  return '#22c55e';
}

export function SeasonalChart() {
  const currentData = chartData[CURRENT_MONTH];
  const yearlyTotal = SEASONAL_DEMAND.yearlyTotal;
  const currentIndex = SEASONAL_INDICES[CURRENT_MONTH];

  return (
    <div className="bg-griseus-card rounded-xl border border-griseus-border p-5 animate-fade-in-up">
      <h3 className="text-sm font-medium text-griseus-muted mb-4 uppercase tracking-wider">
        Mevsimsel Talep Paterni — 3 Yıl Ortalaması (2023-2025)
      </h3>

      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barCategoryGap="12%">
            <XAxis
              dataKey="name"
              tick={{ fill: '#6b7280', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />
            <ReferenceLine
              y={yearlyTotal / 12}
              stroke="#374151"
              strokeDasharray="3 3"
              label={{ value: 'Ort', fill: '#4b5563', fontSize: 10, position: 'right' }}
            />
            <Tooltip
              contentStyle={{
                background: '#1f2937',
                border: '1px solid #374151',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value: number, _name: string, props: any) => [
                `${value} adet (${props.payload.index.toFixed(2)}×)`,
                'Talep',
              ]}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={getBarColor(entry.index, entry.isCurrent)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap gap-3 mt-3">
        <InfoBadge
          label="Bu Ay"
          value={`${currentData.name} — ${currentData.value} adet`}
          color="bg-griseus-accent/20 text-griseus-accent"
        />
        <InfoBadge
          label="Yıllık"
          value={`${yearlyTotal.toLocaleString()} adet`}
          color="bg-griseus-border text-griseus-text"
        />
        <InfoBadge
          label="Mevsim Endeksi"
          value={`${currentIndex.toFixed(2)}×`}
          color="bg-griseus-border text-griseus-text"
        />
      </div>
    </div>
  );
}

function InfoBadge({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${color}`}>
      {label}: {value}
    </span>
  );
}

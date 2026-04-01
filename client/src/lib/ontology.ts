// ═══════════════════════════════════════════════════════════════
// PALANTIR ONTOLOGY ENGINE — Seasonal Forward Walk Algorithm
// ═══════════════════════════════════════════════════════════════
//
// Ontology Graph:
//   Part → (BOM) → Product → (demand_pattern) → Season
//   Part → (supplied_by) → Supplier
//
// Key Insight: Seasonal demand propagates through the ontology
// from Product down to each Part via BOM relationships.
// Each part's consumption is no longer flat — it inherits
// the product's seasonal modulation.
// ═══════════════════════════════════════════════════════════════

import { SEASONAL_INDICES, DAYS_IN_MONTH, SEASONAL_DEMAND, type Part } from '@/data/elt-7-11';

// ─── Current date context ───
const NOW = new Date();
const CURRENT_MONTH = NOW.getMonth(); // 0-indexed (0=Jan, 3=Apr)
const CURRENT_DAY = NOW.getDate();
const REMAINING_DAYS_THIS_MONTH = DAYS_IN_MONTH[CURRENT_MONTH] - CURRENT_DAY + 1;

// ─── CORE: Seasonal Forward Walk ───
// Instead of: days = stock / flat_rate
// We simulate forward day-by-day with seasonal modulation
export function calculateSeasonalDays(part: Part): number {
  if (part.stock <= 0) return 0;

  let remainingStock = part.stock;
  let totalDays = 0;
  let monthIndex = CURRENT_MONTH;
  let isFirstMonth = true;

  // Walk forward month by month until stock depletes
  const maxIterations = 200; // safety: ~16 years
  let iterations = 0;

  while (remainingStock > 0 && iterations < maxIterations) {
    const seasonalIndex = SEASONAL_INDICES[monthIndex];
    const adjustedDailyRate = part.dailyRate * seasonalIndex;
    const daysInThisMonth = isFirstMonth ? REMAINING_DAYS_THIS_MONTH : DAYS_IN_MONTH[monthIndex];
    const monthConsumption = adjustedDailyRate * daysInThisMonth;

    if (monthConsumption >= remainingStock) {
      // Stock runs out this month
      const daysUntilEmpty = adjustedDailyRate > 0 ? remainingStock / adjustedDailyRate : daysInThisMonth;
      totalDays += Math.ceil(daysUntilEmpty);
      remainingStock = 0;
    } else {
      remainingStock -= monthConsumption;
      totalDays += daysInThisMonth;
    }

    isFirstMonth = false;
    monthIndex = (monthIndex + 1) % 12;
    iterations++;
  }

  return totalDays;
}

// ─── Depletion month analysis ───
export interface DepletionInfo {
  month: number;        // 0-indexed
  monthName: string;
  year: number;
  seasonalIndex: number;
  riskLevel: 'KRİTİK' | 'YÜKSEK' | 'ORTA' | 'DÜŞÜK';
  daysFromNow: number;
}

export function getDepletionInfo(part: Part): DepletionInfo | null {
  if (part.stock <= 0) {
    return {
      month: CURRENT_MONTH,
      monthName: SEASONAL_DEMAND.labels[CURRENT_MONTH],
      year: NOW.getFullYear(),
      seasonalIndex: SEASONAL_INDICES[CURRENT_MONTH],
      riskLevel: 'KRİTİK',
      daysFromNow: 0,
    };
  }

  let remainingStock = part.stock;
  let totalDays = 0;
  let monthIndex = CURRENT_MONTH;
  let yearOffset = 0;
  let isFirstMonth = true;
  const maxIterations = 200;
  let iterations = 0;

  while (remainingStock > 0 && iterations < maxIterations) {
    const seasonalIndex = SEASONAL_INDICES[monthIndex];
    const adjustedDailyRate = part.dailyRate * seasonalIndex;
    const daysInThisMonth = isFirstMonth ? REMAINING_DAYS_THIS_MONTH : DAYS_IN_MONTH[monthIndex];
    const monthConsumption = adjustedDailyRate * daysInThisMonth;

    if (monthConsumption >= remainingStock) {
      const daysUntilEmpty = adjustedDailyRate > 0 ? remainingStock / adjustedDailyRate : daysInThisMonth;
      totalDays += Math.ceil(daysUntilEmpty);

      // Determine risk based on seasonal index at depletion time
      const idx = SEASONAL_INDICES[monthIndex];
      let riskLevel: DepletionInfo['riskLevel'];
      if (idx >= 1.5) riskLevel = 'KRİTİK';
      else if (idx >= 1.1) riskLevel = 'YÜKSEK';
      else if (idx >= 0.7) riskLevel = 'ORTA';
      else riskLevel = 'DÜŞÜK';

      return {
        month: monthIndex,
        monthName: SEASONAL_DEMAND.labels[monthIndex],
        year: NOW.getFullYear() + yearOffset,
        seasonalIndex: idx,
        riskLevel,
        daysFromNow: totalDays,
      };
    }

    remainingStock -= monthConsumption;
    totalDays += daysInThisMonth;
    isFirstMonth = false;

    if (monthIndex === 11) yearOffset++;
    monthIndex = (monthIndex + 1) % 12;
    iterations++;
  }

  return null;
}

// ─── Dynamic Reorder Point (Seasonal) ───
export function getSeasonalReorderPoint(part: Part): number {
  const currentIndex = SEASONAL_INDICES[CURRENT_MONTH];
  // Reorder point scales with seasonal demand
  return Math.ceil(part.reorderPoint * currentIndex);
}

// ─── Seasonal Urgency Status ───
export function getSeasonalStatus(part: Part, seasonalDays: number): Part['status'] {
  if (seasonalDays <= 0) return 'KRİTİK';

  const dynamicReorderPoint = getSeasonalReorderPoint(part);

  // Check if stock (in days) is below seasonal reorder point
  if (seasonalDays <= dynamicReorderPoint) return 'KRİTİK';
  if (seasonalDays <= dynamicReorderPoint * 3) return 'NEGATİF';
  if (seasonalDays <= dynamicReorderPoint * 10) return 'YETERLİ';
  return 'BOL';
}

// ─── Full Ontology Analysis for a Part ───
export interface OntologyResult {
  part: Part;
  flatDays: number;
  seasonalDays: number;
  difference: number;
  depletion: DepletionInfo | null;
  seasonalReorderPoint: number;
  seasonalStatus: Part['status'];
  currentSeasonalRate: number;     // Adjusted daily rate for current month
  peakSeasonalRate: number;        // Max daily rate during peak season
  winterStressTest: boolean;       // Will this part deplete during winter?
}

export function analyzePartOntology(part: Part): OntologyResult {
  const seasonalDays = calculateSeasonalDays(part);
  const depletion = getDepletionInfo(part);
  const seasonalReorderPoint = getSeasonalReorderPoint(part);
  const seasonalStatus = getSeasonalStatus(part, seasonalDays);
  const currentSeasonalRate = part.dailyRate * SEASONAL_INDICES[CURRENT_MONTH];
  const peakIndex = Math.max(...SEASONAL_INDICES);
  const peakSeasonalRate = part.dailyRate * peakIndex;

  // Winter stress test: does the part deplete during high-season months (Nov-Feb)?
  const winterMonths = [10, 11, 0, 1]; // Nov, Dec, Jan, Feb
  const winterStressTest = depletion ? winterMonths.includes(depletion.month) : false;

  return {
    part,
    flatDays: part.flatDays,
    seasonalDays,
    difference: seasonalDays - part.flatDays,
    depletion,
    seasonalReorderPoint,
    seasonalStatus,
    currentSeasonalRate,
    peakSeasonalRate,
    winterStressTest,
  };
}

// ─── Batch Analysis ───
export function analyzeAllParts(parts: Part[]): OntologyResult[] {
  return parts.map(analyzePartOntology).sort((a, b) => a.seasonalDays - b.seasonalDays);
}

// ─── Order Simulation with Seasonality ───
export interface SimulationResult {
  canProduce: boolean;
  quantity: number;
  bottlenecks: { part: Part; maxProducible: number; deficit: number }[];
  materialNeeds: { part: Part; needed: number; surplus: number }[];
  seasonalContext: {
    currentMonth: string;
    seasonalIndex: number;
    adjustedDailyDemand: number;
    daysToFulfill: number;
  };
}

export function simulateOrder(parts: Part[], quantity: number): SimulationResult {
  const bottlenecks: SimulationResult['bottlenecks'] = [];
  const materialNeeds: SimulationResult['materialNeeds'] = [];
  let canProduce = true;

  for (const part of parts) {
    const needed = part.bomQty * quantity;
    const surplus = part.stock - needed;
    const maxProducible = part.bomQty > 0 ? Math.floor(part.stock / part.bomQty) : Infinity;

    materialNeeds.push({ part, needed, surplus });

    if (surplus < 0) {
      canProduce = false;
      bottlenecks.push({ part, maxProducible, deficit: Math.abs(surplus) });
    }
  }

  bottlenecks.sort((a, b) => a.maxProducible - b.maxProducible);
  materialNeeds.sort((a, b) => a.surplus - b.surplus);

  const currentIndex = SEASONAL_INDICES[CURRENT_MONTH];
  const adjustedDailyDemand = SEASONAL_DEMAND.dailyAvg * currentIndex;
  const daysToFulfill = adjustedDailyDemand > 0 ? quantity / adjustedDailyDemand : 0;

  return {
    canProduce,
    quantity,
    bottlenecks,
    materialNeeds,
    seasonalContext: {
      currentMonth: SEASONAL_DEMAND.labels[CURRENT_MONTH],
      seasonalIndex: currentIndex,
      adjustedDailyDemand,
      daysToFulfill,
    },
  };
}

// ─── Risk Calendar ───
export interface MonthRisk {
  month: string;
  index: number;
  seasonalIndex: number;
  partsAtRisk: OntologyResult[];
  totalDailyDemand: number;
}

export function generateRiskCalendar(results: OntologyResult[]): MonthRisk[] {
  return SEASONAL_DEMAND.labels.map((label, i) => {
    const partsAtRisk = results.filter(
      (r) => r.depletion && r.depletion.month === i
    );
    return {
      month: label,
      index: i,
      seasonalIndex: SEASONAL_INDICES[i],
      partsAtRisk,
      totalDailyDemand: SEASONAL_DEMAND.dailyAvg * SEASONAL_INDICES[i],
    };
  });
}

// ─── Ontology Summary ───
export interface OntologySummary {
  totalParts: number;
  criticalParts: number;
  winterRiskParts: number;
  avgDaysDifference: number;
  maxProducible: number;
  currentSeasonLabel: string;
  currentSeasonIndex: number;
  nextPeakMonth: string;
  nextPeakIndex: number;
}

export function getOntologySummary(results: OntologyResult[]): OntologySummary {
  const criticalParts = results.filter(r => r.seasonalStatus === 'KRİTİK').length;
  const winterRiskParts = results.filter(r => r.winterStressTest).length;
  const diffs = results.filter(r => r.flatDays > 0).map(r => r.difference);
  const avgDiff = diffs.length > 0 ? diffs.reduce((a, b) => a + b, 0) / diffs.length : 0;

  // Find max producible from non-yari-mamul parts
  const producibleParts = results
    .filter(r => !r.part.isYariMamul && r.part.bomQty > 0)
    .map(r => Math.floor(r.part.stock / r.part.bomQty));
  const maxProducible = producibleParts.length > 0 ? Math.min(...producibleParts) : 0;

  // Find next peak month (seasonal index >= 1.3)
  let nextPeakIdx = CURRENT_MONTH;
  for (let i = 0; i < 12; i++) {
    const idx = (CURRENT_MONTH + i) % 12;
    if (SEASONAL_INDICES[idx] >= 1.3) {
      nextPeakIdx = idx;
      break;
    }
  }

  return {
    totalParts: results.length,
    criticalParts,
    winterRiskParts,
    avgDaysDifference: Math.round(avgDiff),
    maxProducible,
    currentSeasonLabel: SEASONAL_DEMAND.labels[CURRENT_MONTH],
    currentSeasonIndex: SEASONAL_INDICES[CURRENT_MONTH],
    nextPeakMonth: SEASONAL_DEMAND.labels[nextPeakIdx],
    nextPeakIndex: SEASONAL_INDICES[nextPeakIdx],
  };
}

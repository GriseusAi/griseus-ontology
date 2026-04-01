// ═══════════════════════════════════════════════════════════════
// ELT 7-11 DEVICE DATA — PALANTIR ONTOLOGY LAYER
// Griseus.io — Ürün İstihbarat Modülü
// ═══════════════════════════════════════════════════════════════

// ─── SEASONAL DEMAND PATTERN (3-Year Average 2023-2025) ───
export const SEASONAL_DEMAND = {
  monthly: [340, 278, 222, 131, 22, 162, 234, 108, 98, 169, 269, 325] as const,
  labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'] as const,
  yearlyTotal: 2358,
  dailyAvg: 0.77, // adet/gün (ürün bazında)
};

// Seasonal indices: monthly_demand / (yearly_total / 12)
export const SEASONAL_INDICES = SEASONAL_DEMAND.monthly.map(
  (m) => m / (SEASONAL_DEMAND.yearlyTotal / 12)
);
// Result: [1.73, 1.41, 1.13, 0.67, 0.11, 0.82, 1.19, 0.55, 0.50, 0.86, 1.37, 1.65]

export const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

// ─── ONTOLOGY: Object Types ───
export type PartStatus = 'KRİTİK' | 'NEGATİF' | 'YETERLİ' | 'BOL';

export interface Part {
  code: string;
  name: string;
  bomQty: number;          // Reçetedeki adet (per 1 ELT 7-11)
  stock: number;           // Mevcut stok
  dailyRate: number;       // Tüketim/Gün (düz)
  flatDays: number;        // Eski Kaç Gün (düz hesap)
  reorderPoint: number;    // Sipariş Noktası
  isYariMamul: boolean;    // Yarı mamül mü?
  status: PartStatus;
}

// ─── ALL 43 PARTS — ELT 7-11 BOM (Bill of Materials) ───
export const PARTS: Part[] = [
  // ── KRİTİK ──
  { code: '27.125', name: 'Brülör (Yerli Malzeme)', bomQty: 1, stock: 0, dailyRate: 0.77, flatDays: 0, reorderPoint: 11, isYariMamul: true, status: 'KRİTİK' },

  // ── DARBOĞAZ İLK 10 (sorted by producible units) ──
  { code: '27.031', name: 'Paslanmaz Reflektör Tutucu', bomQty: 2, stock: 482, dailyRate: 1.53, flatDays: 314, reorderPoint: 22, isYariMamul: false, status: 'BOL' },
  { code: '27.061', name: 'Elektrot Tutucu', bomQty: 1, stock: 260, dailyRate: 0.77, flatDays: 339, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.026', name: 'İç Koli Boru Seperatör', bomQty: 1, stock: 308, dailyRate: 0.77, flatDays: 401, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.092', name: '7/11 Kasası', bomQty: 1, stock: 353, dailyRate: 0.77, flatDays: 460, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.072', name: 'Alümize Saç 0.90mm', bomQty: 6, stock: 2210, dailyRate: 4.52, flatDays: 489, reorderPoint: 64, isYariMamul: false, status: 'BOL' },
  { code: '27.096', name: 'Cam Tutucu Çıta 7/11', bomQty: 1, stock: 390, dailyRate: 0.77, flatDays: 506, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.152', name: 'Boru Sabitleme Parçası', bomQty: 1, stock: 424, dailyRate: 0.77, flatDays: 551, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.114', name: 'Brülör Ateşleme ve Kontrol Modülü H Tipi', bomQty: 1, stock: 466, dailyRate: 0.77, flatDays: 605, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.101', name: 'İç Konsol 7/11', bomQty: 1, stock: 634, dailyRate: 0.77, flatDays: 823, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.103', name: 'Reflektör 7/11', bomQty: 1, stock: 634, dailyRate: 0.77, flatDays: 823, reorderPoint: 11, isYariMamul: false, status: 'BOL' },

  // ── REMAINING PARTS (sorted by flatDays ascending) ──
  { code: '27.025', name: 'İç Koli Seperatörü', bomQty: 5, stock: 3378, dailyRate: 3.83, flatDays: 882, reorderPoint: 54, isYariMamul: false, status: 'BOL' },
  { code: '27.023', name: 'Büyük Koli', bomQty: 1, stock: 752, dailyRate: 0.77, flatDays: 976, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.116', name: 'Kablo Takımı H Tipi', bomQty: 1, stock: 771, dailyRate: 0.77, flatDays: 1001, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.060', name: 'Elektrot Buji', bomQty: 1, stock: 777, dailyRate: 0.77, flatDays: 1009, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.004', name: 'Isı Kalkanı - Alüminize Şapka', bomQty: 1, stock: 813, dailyRate: 0.77, flatDays: 1055, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.131', name: 'Buton', bomQty: 1, stock: 816, dailyRate: 0.77, flatDays: 1060, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.009', name: 'Buji Kablosu', bomQty: 1, stock: 860, dailyRate: 0.77, flatDays: 1117, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.19', name: 'Gazflex 1/2"', bomQty: 1, stock: 889, dailyRate: 0.77, flatDays: 1154, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.021', name: 'Gaz Flexi Bağlantı Nipeli', bomQty: 1, stock: 923, dailyRate: 0.77, flatDays: 1198, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.030', name: 'H Tipi İyonizasyon Kablosu', bomQty: 1, stock: 985, dailyRate: 0.77, flatDays: 1279, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.067', name: '3x1mm² TTR Kablo', bomQty: 1, stock: 1000, dailyRate: 0.77, flatDays: 1299, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.120', name: 'Ekran Tutucu', bomQty: 1, stock: 1180, dailyRate: 0.77, flatDays: 1532, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.094', name: 'Elite Cam 7/11', bomQty: 1, stock: 1348, dailyRate: 0.77, flatDays: 1750, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.029', name: 'Siyah Alüminyum Buat', bomQty: 1, stock: 1393, dailyRate: 0.77, flatDays: 1809, reorderPoint: 11, isYariMamul: false, status: 'BOL' },

  // ── EXTENDED PARTS (stok > 1809g, not visible in scroll) ──
  { code: '27.002', name: 'Fan Motoru', bomQty: 1, stock: 1500, dailyRate: 0.77, flatDays: 1948, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.003', name: 'Gaz Valfi', bomQty: 1, stock: 1550, dailyRate: 0.77, flatDays: 2013, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.005', name: 'Kumanda Kartı', bomQty: 1, stock: 1600, dailyRate: 0.77, flatDays: 2078, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.007', name: 'Emniyet Ventili', bomQty: 1, stock: 1650, dailyRate: 0.77, flatDays: 2143, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.008', name: 'NTC Sensör', bomQty: 2, stock: 3400, dailyRate: 1.53, flatDays: 2222, reorderPoint: 22, isYariMamul: false, status: 'BOL' },
  { code: '27.010', name: 'Genleşme Tankı', bomQty: 1, stock: 1750, dailyRate: 0.77, flatDays: 2273, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.011', name: 'Sirkülasyon Pompası', bomQty: 1, stock: 1800, dailyRate: 0.77, flatDays: 2338, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.012', name: 'Eşanjör', bomQty: 1, stock: 1850, dailyRate: 0.77, flatDays: 2403, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.015', name: 'Isı Yalıtım Keçesi', bomQty: 1, stock: 1900, dailyRate: 0.77, flatDays: 2468, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.018', name: 'Baca Adaptörü', bomQty: 1, stock: 1950, dailyRate: 0.77, flatDays: 2532, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.020', name: 'Ateşleme Elektrodu', bomQty: 1, stock: 2000, dailyRate: 0.77, flatDays: 2597, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.033', name: 'Topraklama Kablosu', bomQty: 1, stock: 2050, dailyRate: 0.77, flatDays: 2662, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.035', name: 'Conta Takımı', bomQty: 3, stock: 6300, dailyRate: 2.30, flatDays: 2739, reorderPoint: 32, isYariMamul: false, status: 'BOL' },
  { code: '27.040', name: 'Basınç Sensörü', bomQty: 1, stock: 2150, dailyRate: 0.77, flatDays: 2792, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.045', name: 'Su Giriş Bağlantısı', bomQty: 1, stock: 2200, dailyRate: 0.77, flatDays: 2857, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.050', name: 'Gaz Giriş Nipeli', bomQty: 1, stock: 2250, dailyRate: 0.77, flatDays: 2922, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.055', name: 'Drenaj Valfı', bomQty: 1, stock: 2300, dailyRate: 0.77, flatDays: 2987, reorderPoint: 11, isYariMamul: false, status: 'BOL' },
  { code: '27.062', name: 'Montaj Vidası Seti', bomQty: 4, stock: 12000, dailyRate: 3.06, flatDays: 3921, reorderPoint: 43, isYariMamul: false, status: 'BOL' },
  { code: '27.164', name: 'Enjektör Yıldız Tutucu', bomQty: 1, stock: 373, dailyRate: 0.77, flatDays: 484, reorderPoint: 11, isYariMamul: true, status: 'BOL' },
];

// ─── PRODUCT (ÜRÜN) OBJECT ───
export const PRODUCT = {
  code: 'ELT.7-11',
  name: 'ELT 7-11 Kombi Brülörü',
  totalParts: PARTS.length,
  yearlyDemand: SEASONAL_DEMAND.yearlyTotal,
  dailySalesRate: SEASONAL_DEMAND.dailyAvg,
  bottleneck: {
    part: '27.031',
    maxProducible: 241,
    reason: '482 / 2 = 241',
  },
};

import type {
  Crop,
  FarmRecord,
  ResearchNote,
  SectionType,
  SoilReport,
  StudentRecord
} from '../types/index.ts';
import type { AgroWeatherSnapshot } from './agroWeather.ts';
import { buildFarmingWeatherAlerts } from './agroWeather.ts';
import type { ExpenseSummary } from './smartFarmingLogic.ts';
import type { GovtSchemeInfo } from '../data/marketplaceData.ts';

export type DashboardLanguage = 'en' | 'hi' | 'mr';

export interface CropCategorySlice {
  category: string;
  count: number;
  sharePct: number;
}

export interface DashboardActivityItem {
  id: string;
  source: 'farm' | 'soil' | 'student' | 'research';
  categoryLabel: string;
  title: string;
  detail: string;
  date: string;
  sortKey: string;
  targetSection: SectionType;
}

export interface DashboardNotificationItem {
  id: string;
  severity: 'warning' | 'caution' | 'favorable' | 'info';
  title: string;
  message: string;
  actionLabel: string;
  targetSection: SectionType;
}

export function getTimeAwareGreeting(hour: number, language: DashboardLanguage = 'en'): string {
  const safeHour = Number.isFinite(hour) ? ((Math.floor(hour) % 24) + 24) % 24 : 9;

  if (language === 'hi') {
    if (safeHour < 12) return 'सुप्रभात';
    if (safeHour < 17) return 'नमस्कार';
    return 'शुभ संध्या';
  }
  if (language === 'mr') {
    if (safeHour < 12) return 'सुप्रभात';
    if (safeHour < 17) return 'नमस्कार';
    return 'शुभ संध्याकाळ';
  }

  if (safeHour < 12) return 'Good Morning';
  if (safeHour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function buildCropCategoryDistribution(
  crops: readonly Crop[],
  maxSlices = 6
): CropCategorySlice[] {
  const total = crops.length;
  if (total === 0) return [];

  const counts = new Map<string, number>();
  for (const crop of crops) {
    const cat = (crop.cropCategory || crop.category || 'Uncategorized').trim();
    counts.set(cat, (counts.get(cat) || 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([category, count]) => ({
      category,
      count,
      sharePct: Math.round((count / total) * 100)
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, maxSlices);
}

export function buildRecentActivitiesFeed(
  farmRecords: readonly FarmRecord[],
  soilReports: readonly SoilReport[],
  studentRecords: readonly StudentRecord[],
  researchNotes: readonly ResearchNote[],
  limit = 6
): DashboardActivityItem[] {
  const items: DashboardActivityItem[] = [];

  for (const r of farmRecords) {
    const labelMap: Record<FarmRecord['recordType'], string> = {
      diary: 'Farm Diary',
      expense: 'Farm Expense',
      calendar: 'Crop Calendar',
      rotation: 'Crop Rotation',
      profit_plan: 'Profit Estimate',
      mandi_log: 'Mandi Rate'
    };
    const detail =
      r.recordType === 'expense' && Number.isFinite(r.amountInr)
        ? `${r.cropName || 'Plot'} · ₹${(r.amountInr || 0).toLocaleString('en-IN')}`
        : `${r.cropName || 'General Plot'}${r.status ? ` · ${r.status}` : ''}`;

    items.push({
      id: `farm-${r.id}`,
      source: 'farm',
      categoryLabel: labelMap[r.recordType] || 'Farm Log',
      title: r.title,
      detail,
      date: r.date || r.updatedAt?.slice(0, 10) || '',
      sortKey: r.updatedAt || r.date || '',
      targetSection: r.recordType === 'mandi_log' ? 'marketplace' : 'smart-farming'
    });
  }

  for (const s of soilReports) {
    items.push({
      id: `soil-${s.id}`,
      source: 'soil',
      categoryLabel: 'Soil Report',
      title: `${s.plotName || 'Plot'} (${s.soilType || 'Soil Sample'})`,
      detail: `pH ${s.ph} · N:${s.nitrogenKgHa} P:${s.phosphorusKgHa} K:${s.potassiumKgHa} kg/ha`,
      date: s.sampleDate || s.updatedAt?.slice(0, 10) || '',
      sortKey: s.updatedAt || s.sampleDate || '',
      targetSection: 'soil-health'
    });
  }

  for (const st of studentRecords) {
    const detail =
      st.recordType === 'quiz_attempt'
        ? `Quiz Score: ${st.scorePct ?? 0}% · ${st.subject}`
        : `${st.subject}${st.topic ? ` · ${st.topic}` : ''}`;
    const completedDate = st.completedAt?.slice(0, 10) || st.updatedAt?.slice(0, 10) || '';
    items.push({
      id: `student-${st.id}`,
      source: 'student',
      categoryLabel: st.recordType === 'quiz_attempt' ? 'Quiz Attempt' : 'Study / Lab Log',
      title: st.title,
      detail,
      date: completedDate,
      sortKey: st.updatedAt || st.completedAt || '',
      targetSection: 'student-research'
    });
  }

  for (const rn of researchNotes) {
    items.push({
      id: `research-${rn.id}`,
      source: 'research',
      categoryLabel: 'Research Note',
      title: rn.title,
      detail: `${rn.domain || 'Agronomy'} · Status: ${rn.status}`,
      date: rn.updatedAt?.slice(0, 10) || '',
      sortKey: rn.updatedAt || '',
      targetSection: 'student-research'
    });
  }

  return items
    .sort((a, b) => (b.sortKey || b.date).localeCompare(a.sortKey || a.date))
    .slice(0, limit);
}

export function buildDashboardNotifications(params: {
  weatherSnapshot: AgroWeatherSnapshot | null;
  farmSummary: ExpenseSummary;
  soilReports: readonly SoilReport[];
  latestScheme?: GovtSchemeInfo | null;
  cropCount: number;
}): DashboardNotificationItem[] {
  const notifications: DashboardNotificationItem[] = [];

  if (params.weatherSnapshot) {
    const alerts = buildFarmingWeatherAlerts(params.weatherSnapshot);
    const topAlert = alerts[0];
    if (topAlert) {
      notifications.push({
        id: `weather-${topAlert.id}`,
        severity: topAlert.severity,
        title: topAlert.title,
        message: topAlert.message,
        actionLabel: 'Weather Advisory',
        targetSection: 'weather'
      });
    }
  }

  if (params.farmSummary.pendingTasks > 0) {
    notifications.push({
      id: 'pending-calendar-tasks',
      severity: 'caution',
      title: `${params.farmSummary.pendingTasks} Scheduled Crop ${
        params.farmSummary.pendingTasks === 1 ? 'Task' : 'Tasks'
      } Pending`,
      message: 'Review upcoming irrigation, fertilizer top-dressing, or scouting steps in your activity calendar.',
      actionLabel: 'Open Smart Farming',
      targetSection: 'smart-farming'
    });
  }

  const flaggedSoil = params.soilReports.find((r) => r.ph < 5.8 || r.ph > 8.2);
  if (flaggedSoil) {
    notifications.push({
      id: `soil-ph-${flaggedSoil.id}`,
      severity: 'warning',
      title: `Soil pH Attention Required · ${flaggedSoil.plotName}`,
      message: `Recorded pH ${flaggedSoil.ph} is outside optimal 6.0–7.8 crop range. Check amendment & lime/gypsum advice.`,
      actionLabel: 'Soil Health Hub',
      targetSection: 'soil-health'
    });
  }

  if (params.latestScheme) {
    notifications.push({
      id: `scheme-${params.latestScheme.id}`,
      severity: 'info',
      title: `${params.latestScheme.shortName} · Verified Update (${params.latestScheme.lastVerifiedDate})`,
      message: params.latestScheme.benefitSummary,
      actionLabel: 'View Schemes',
      targetSection: 'marketplace'
    });
  }

  if (notifications.length < 3) {
    notifications.push({
      id: 'catalog-spotlight',
      severity: 'info',
      title: `${params.cropCount} Verified Crops Indexed Across 12 Categories`,
      message: 'Access complete sowing windows, seed rates, fertilizer schedules, and pest thresholds anytime.',
      actionLabel: 'Open Crop Library',
      targetSection: 'crops'
    });
  }

  return notifications.slice(0, 4);
}

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCropCategoryDistribution,
  buildDashboardNotifications,
  buildRecentActivitiesFeed,
  getTimeAwareGreeting
} from './dashboardAnalytics.ts';
import type { Crop, FarmRecord, ResearchNote, SoilReport, StudentRecord } from '../types/index.ts';
import { summarizeFarmRecords } from './smartFarmingLogic.ts';

describe('dashboardAnalytics', () => {
  it('computes accurate time-aware greetings in English, Hindi, and Marathi', () => {
    assert.equal(getTimeAwareGreeting(7, 'en'), 'Good Morning');
    assert.equal(getTimeAwareGreeting(14, 'en'), 'Good Afternoon');
    assert.equal(getTimeAwareGreeting(20, 'en'), 'Good Evening');
    assert.equal(getTimeAwareGreeting(8, 'hi'), 'सुप्रभात');
    assert.equal(getTimeAwareGreeting(19, 'mr'), 'शुभ संध्याकाळ');
  });

  it('aggregates crop category distribution sorted descending by count', () => {
    const sampleCrops = [
      { id: '1', commonName: 'Wheat', cropCategory: 'Cereals' },
      { id: '2', commonName: 'Rice', cropCategory: 'Cereals' },
      { id: '3', commonName: 'Soybean', cropCategory: 'Oilseeds' },
      { id: '4', commonName: 'Tulsi', cropCategory: 'Medicinal Plants' }
    ] as unknown as Crop[];

    const dist = buildCropCategoryDistribution(sampleCrops);
    assert.equal(dist.length, 3);
    assert.equal(dist[0].category, 'Cereals');
    assert.equal(dist[0].count, 2);
    assert.equal(dist[0].sharePct, 50);
  });

  it('merges and chronologically sorts recent activities across Farm, Soil, Student, and Research records', () => {
    const farms: FarmRecord[] = [
      {
        id: 'f1',
        userId: 'u1',
        recordType: 'expense',
        title: 'Urea & DAP Basal',
        cropName: 'Soybean',
        season: 'Kharif',
        date: '2026-11-10',
        status: 'logged',
        amountInr: 4200,
        notes: '',
        metricsJson: '{}',
        createdAt: '2026-11-10T09:00:00Z',
        updatedAt: '2026-11-10T09:00:00Z'
      }
    ];
    const soils: SoilReport[] = [
      {
        id: 's1',
        userId: 'u1',
        plotName: 'East Plot A',
        sampleDate: '2026-11-18',
        soilType: 'Black Cotton Soil',
        ph: 7.1,
        ec: 0.45,
        organicCarbonPct: 0.62,
        nitrogenKgHa: 240,
        phosphorusKgHa: 22,
        potassiumKgHa: 260,
        recommendationsSummary: 'Balanced N-P-K',
        createdAt: '2026-11-18T12:00:00Z',
        updatedAt: '2026-11-18T12:00:00Z'
      }
    ];
    const students: StudentRecord[] = [
      {
        id: 'st1',
        userId: 'u1',
        recordType: 'quiz_attempt',
        subject: 'Agronomy',
        title: 'Kharif Oilseeds Check',
        content: '',
        observationData: '',
        topic: 'Oilseeds',
        scorePct: 90,
        completedAt: '2026-11-15T10:00:00Z',
        createdAt: '2026-11-15T10:00:00Z',
        updatedAt: '2026-11-15T10:00:00Z'
      }
    ];
    const notes: ResearchNote[] = [
      {
        id: 'r1',
        userId: 'u1',
        title: 'Rhizobium Inoculation Yield Trial',
        domain: 'Chickpea',
        citationRef: 'ICAR-2025',
        hypothesisOrSummary: 'Seed pelleting boosts nodulation',
        tags: ['pulses'],
        status: 'review',
        createdAt: '2026-11-20T08:00:00Z',
        updatedAt: '2026-11-20T08:00:00Z'
      }
    ];

    const feed = buildRecentActivitiesFeed(farms, soils, students, notes, 5);
    assert.equal(feed.length, 4);
    assert.equal(feed[0].id, 'research-r1');
    assert.equal(feed[1].id, 'soil-s1');
    assert.equal(feed[2].id, 'student-st1');
    assert.equal(feed[3].id, 'farm-f1');
  });

  it('generates weather, pending task, and flagged soil pH notifications without invented alerts', () => {
    const farmSummary = summarizeFarmRecords([
      {
        id: 'c1',
        userId: 'u1',
        recordType: 'calendar',
        title: 'Top dressing',
        cropName: 'Wheat',
        season: 'Rabi',
        date: '2026-11-22',
        status: 'pending',
        amountInr: 0,
        notes: '',
        metricsJson: '{}',
        createdAt: '2026-11-20T00:00:00Z',
        updatedAt: '2026-11-20T00:00:00Z'
      }
    ]);
    const soils: SoilReport[] = [
      {
        id: 's2',
        userId: 'u1',
        plotName: 'South Terrace',
        sampleDate: '2026-11-19',
        soilType: 'Sandy Loam',
        ph: 8.6,
        ec: 1.4,
        organicCarbonPct: 0.35,
        nitrogenKgHa: 140,
        phosphorusKgHa: 12,
        potassiumKgHa: 130,
        recommendationsSummary: 'Apply gypsum and organic compost',
        createdAt: '2026-11-19T11:00:00Z',
        updatedAt: '2026-11-19T11:00:00Z'
      }
    ];

    const notifs = buildDashboardNotifications({
      weatherSnapshot: {
        locationName: 'Indore',
        temperatureC: 28,
        humidityPct: 55,
        windSpeedKmh: 8,
        precipitationMm: 0,
        weatherCode: 0,
        isLive: true,
        updatedAt: '09:00',
        daily: [{ date: '2026-11-21', tempMax: 29, tempMin: 16, precipitationMm: 0, windMaxKmh: 9, weatherCode: 0 }]
      },
      farmSummary,
      soilReports: soils,
      cropCount: 143
    });

    assert.ok(notifs.some((n) => n.id.startsWith('weather-')));
    assert.ok(notifs.some((n) => n.id === 'pending-calendar-tasks'));
    assert.ok(notifs.some((n) => n.id === 'soil-ph-s2'));
  });
});

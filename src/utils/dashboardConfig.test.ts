import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_ROLE_DASHBOARDS,
  ROLE_DASHBOARD_DEFINITIONS,
  getDashboardDefinition,
  getDashboardPersonaForSection,
  getDashboardSectionForPersona,
  isDashboardSection
} from './dashboardConfig';
import { CALCULATOR_CATEGORIES } from './farmerCalculators';
import { createNavigationSnapshot } from './navigationHistory';

test('Student Dashboard defines all 9 required student modules with valid destinations', () => {
  const student = getDashboardDefinition('student-dashboard');
  const titles = student.cards.map((c) => c.title);

  assert.deepEqual(titles, [
    'Crop Library',
    'Agriculture Study Materials',
    'Subject-wise Notes',
    'MCQs and Practice Questions',
    'Practical Knowledge',
    'Plant Identification',
    'Agricultural Terminology',
    'Student Research Resources',
    'Saved Resources'
  ]);

  const savedCard = student.cards.find((c) => c.title === 'Saved Resources');
  assert.equal(savedCard?.target.savedOnly, true);
  assert.equal(savedCard?.target.requiresAuthForPersonal, true);
});

test('Farmer Dashboard defines all 9 required farmer modules with valid destinations', () => {
  const farmer = getDashboardDefinition('farmer-dashboard');
  const titles = farmer.cards.map((c) => c.title);

  assert.deepEqual(titles, [
    'AI Crop Doctor',
    'Crop Guidance',
    'Kharif, Rabi and Zaid Crops',
    'Fertilizer and Nutrient Guidance',
    'Pest and Disease Management',
    'Weather Information',
    'Irrigation Management',
    'Farmer Calculator Hub',
    'Modern Farming Practices'
  ]);
});

test('Researcher Dashboard defines all 8 required research modules with valid destinations', () => {
  const researcher = getDashboardDefinition('researcher-dashboard');
  const titles = researcher.cards.map((c) => c.title);

  assert.deepEqual(titles, [
    'Agricultural Research Library',
    'Research Papers',
    'Field Experiment Records',
    'Crop Research',
    'Soil Research',
    'Agricultural Data and Statistics',
    'Research Documentation',
    'Research Resources'
  ]);
});

test('Every dashboard card target resolves to a valid section, sub-tab, or calculator category', () => {
  const validCalcCategories = new Set(CALCULATOR_CATEGORIES.map((c) => c.id));
  const validTabsBySection: Record<string, Set<string>> = {
    'student-research': new Set(['notes', 'practicals', 'quiz', 'research', 'terminology', 'internships']),
    'soil-health': new Set(['reports', 'chemistry', 'shc', 'soil-types']),
    'smart-farming': new Set(['diary', 'expenses', 'profit', 'rotation', 'calendar', 'varieties', 'records'])
  };

  for (const dash of ALL_ROLE_DASHBOARDS) {
    assert.ok(isDashboardSection(dash.id));
    assert.equal(getDashboardSectionForPersona(dash.role), dash.id);
    assert.equal(getDashboardPersonaForSection(dash.id), dash.role);
    assert.equal(ROLE_DASHBOARD_DEFINITIONS[dash.id].id, dash.id);

    for (const card of dash.cards) {
      const snap = createNavigationSnapshot({
        section: card.target.section,
        tab: card.target.tab ?? null
      });
      assert.equal(
        snap.section,
        card.target.section,
        `Card "${card.title}" has invalid target section "${card.target.section}"`
      );

      if (card.target.tab) {
        const allowedTabs = validTabsBySection[card.target.section];
        assert.ok(
          allowedTabs?.has(card.target.tab),
          `Card "${card.title}" references unsupported tab "${card.target.tab}" on section "${card.target.section}"`
        );
      }

      if (card.target.calculatorCategory) {
        assert.ok(
          validCalcCategories.has(card.target.calculatorCategory),
          `Card "${card.title}" references invalid calculator category "${card.target.calculatorCategory}"`
        );
      }
    }
  }
});

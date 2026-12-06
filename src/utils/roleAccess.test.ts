import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getAllowedStudentResearchTabsForScope,
  getAuthorizedBackDashboard,
  getDefaultDashboardForScope,
  getHomepageDirectoryCardsForScope,
  getPrimaryNavLinksForScope,
  getVisibleDashboardIdsForScope,
  isSectionAllowedForScope,
  resolveAuthorizedSection,
  resolveAuthorizedStudentResearchTab,
  resolveEffectiveRoleScope
} from './roleAccess';

test('resolveEffectiveRoleScope resolves guest, owner, owner preview, farmer, student, and researcher', () => {
  assert.equal(
    resolveEffectiveRoleScope({ isAuthenticated: false, isOwner: false, profileRole: 'student' }),
    'guest'
  );
  assert.equal(
    resolveEffectiveRoleScope({ isAuthenticated: true, isOwner: true, profileRole: 'owner' }),
    'owner'
  );
  assert.equal(
    resolveEffectiveRoleScope({
      isAuthenticated: true,
      isOwner: true,
      profileRole: 'owner',
      ownerWorkspacePreference: 'researcher'
    }),
    'researcher'
  );
  assert.equal(
    resolveEffectiveRoleScope({ isAuthenticated: true, isOwner: false, profileRole: 'farmer' }),
    'farmer'
  );
  assert.equal(
    resolveEffectiveRoleScope({ isAuthenticated: true, isOwner: false, profileRole: 'student' }),
    'student'
  );
  assert.equal(
    resolveEffectiveRoleScope({ isAuthenticated: true, isOwner: false, profileRole: 'researcher' }),
    'researcher'
  );
  assert.equal(
    resolveEffectiveRoleScope({ isAuthenticated: true, isOwner: false, profileRole: 'owner' }),
    'farmer'
  );
});

test('Farmer scope displays ONLY farmer-dashboard and farmer-related tools while blocking student/researcher', () => {
  assert.deepEqual(getVisibleDashboardIdsForScope('farmer'), ['farmer-dashboard']);
  assert.equal(getDefaultDashboardForScope('farmer'), 'farmer-dashboard');

  // Allowed farmer routes
  assert.equal(isSectionAllowedForScope('farmer-dashboard', 'farmer'), true);
  assert.equal(isSectionAllowedForScope('farmer', 'farmer'), true);
  assert.equal(isSectionAllowedForScope('calculators', 'farmer'), true);
  assert.equal(isSectionAllowedForScope('smart-farming', 'farmer'), true);
  assert.equal(isSectionAllowedForScope('crop-doctor', 'farmer'), true);
  assert.equal(isSectionAllowedForScope('crop-intelligence', 'farmer'), true);
  assert.equal(isSectionAllowedForScope('soil-health', 'farmer'), true);
  assert.equal(isSectionAllowedForScope('marketplace', 'farmer'), true);
  assert.equal(isSectionAllowedForScope('crops', 'farmer'), true);

  // Blocked student & researcher routes resolve strictly to farmer-dashboard
  assert.equal(isSectionAllowedForScope('student-dashboard', 'farmer'), false);
  assert.equal(isSectionAllowedForScope('researcher-dashboard', 'farmer'), false);
  assert.equal(isSectionAllowedForScope('student', 'farmer'), false);
  assert.equal(isSectionAllowedForScope('student-research', 'farmer'), false);

  assert.equal(resolveAuthorizedSection('dashboard', 'farmer'), 'farmer-dashboard');
  assert.equal(resolveAuthorizedSection('student-dashboard', 'farmer'), 'farmer-dashboard');
  assert.equal(resolveAuthorizedSection('researcher-dashboard', 'farmer'), 'farmer-dashboard');
  assert.equal(resolveAuthorizedSection('student', 'farmer'), 'farmer-dashboard');
  assert.equal(resolveAuthorizedSection('student-research', 'farmer'), 'farmer-dashboard');
});

test('Student scope displays ONLY student-dashboard and student-related tools while blocking farmer/researcher', () => {
  assert.deepEqual(getVisibleDashboardIdsForScope('student'), ['student-dashboard']);
  assert.equal(getDefaultDashboardForScope('student'), 'student-dashboard');

  // Allowed student routes
  assert.equal(isSectionAllowedForScope('student-dashboard', 'student'), true);
  assert.equal(isSectionAllowedForScope('student', 'student'), true);
  assert.equal(isSectionAllowedForScope('student-research', 'student'), true);
  assert.equal(isSectionAllowedForScope('glossary', 'student'), true);
  assert.equal(isSectionAllowedForScope('crops', 'student'), true);

  // Blocked farmer & researcher-only routes resolve strictly to student-dashboard
  assert.equal(isSectionAllowedForScope('farmer-dashboard', 'student'), false);
  assert.equal(isSectionAllowedForScope('researcher-dashboard', 'student'), false);
  assert.equal(isSectionAllowedForScope('farmer', 'student'), false);
  assert.equal(isSectionAllowedForScope('smart-farming', 'student'), false);
  assert.equal(isSectionAllowedForScope('calculators', 'student'), false);
  assert.equal(isSectionAllowedForScope('crop-doctor', 'student'), false);
  assert.equal(isSectionAllowedForScope('crop-intelligence', 'student'), false);
  assert.equal(isSectionAllowedForScope('soil-health', 'student'), false);
  assert.equal(isSectionAllowedForScope('marketplace', 'student'), false);

  assert.equal(resolveAuthorizedSection('dashboard', 'student'), 'student-dashboard');
  assert.equal(resolveAuthorizedSection('farmer-dashboard', 'student'), 'student-dashboard');
  assert.equal(resolveAuthorizedSection('researcher-dashboard', 'student'), 'student-dashboard');
  assert.equal(resolveAuthorizedSection('calculators', 'student'), 'student-dashboard');
  assert.equal(resolveAuthorizedSection('farmer', 'student'), 'student-dashboard');
});

test('Researcher scope displays ONLY researcher-dashboard and researcher-related tools while blocking farmer/student', () => {
  assert.deepEqual(getVisibleDashboardIdsForScope('researcher'), ['researcher-dashboard']);
  assert.equal(getDefaultDashboardForScope('researcher'), 'researcher-dashboard');

  // Allowed researcher routes
  assert.equal(isSectionAllowedForScope('researcher-dashboard', 'researcher'), true);
  assert.equal(isSectionAllowedForScope('articles', 'researcher'), true);
  assert.equal(isSectionAllowedForScope('student-research', 'researcher'), true);
  assert.equal(isSectionAllowedForScope('student', 'researcher'), true);
  assert.equal(isSectionAllowedForScope('soil-health', 'researcher'), true);
  assert.equal(isSectionAllowedForScope('marketplace', 'researcher'), true);
  assert.equal(isSectionAllowedForScope('crops', 'researcher'), true);

  // Blocked farmer & student-only dashboards resolve strictly to researcher-dashboard
  assert.equal(isSectionAllowedForScope('farmer-dashboard', 'researcher'), false);
  assert.equal(isSectionAllowedForScope('student-dashboard', 'researcher'), false);
  assert.equal(isSectionAllowedForScope('farmer', 'researcher'), false);
  assert.equal(isSectionAllowedForScope('smart-farming', 'researcher'), false);
  assert.equal(isSectionAllowedForScope('calculators', 'researcher'), false);
  assert.equal(isSectionAllowedForScope('crop-doctor', 'researcher'), false);

  assert.equal(resolveAuthorizedSection('dashboard', 'researcher'), 'researcher-dashboard');
  assert.equal(resolveAuthorizedSection('farmer-dashboard', 'researcher'), 'researcher-dashboard');
  assert.equal(resolveAuthorizedSection('student-dashboard', 'researcher'), 'researcher-dashboard');
  assert.equal(resolveAuthorizedSection('smart-farming', 'researcher'), 'researcher-dashboard');

  // Researcher Research Hub filters out student-only tabs like quiz & notes
  assert.deepEqual(getAllowedStudentResearchTabsForScope('researcher'), [
    'research',
    'practicals',
    'terminology'
  ]);
  assert.equal(resolveAuthorizedStudentResearchTab('quiz', 'researcher'), 'research');
  assert.equal(resolveAuthorizedStudentResearchTab('notes', 'researcher'), 'research');
  assert.equal(resolveAuthorizedStudentResearchTab('practicals', 'researcher'), 'practicals');
});

test('Primary navigation links and homepage directory cards reflect active role strictly', () => {
  const farmerLinks = getPrimaryNavLinksForScope('farmer', 'en').map((l) => l.section);
  assert.ok(farmerLinks.includes('farmer-dashboard'));
  assert.ok(farmerLinks.includes('farmer'));
  assert.ok(!farmerLinks.includes('student'));
  assert.ok(!farmerLinks.includes('student-dashboard'));
  assert.ok(!farmerLinks.includes('researcher-dashboard'));

  const studentLinks = getPrimaryNavLinksForScope('student', 'en').map((l) => l.section);
  assert.ok(studentLinks.includes('student-dashboard'));
  assert.ok(studentLinks.includes('student'));
  assert.ok(!studentLinks.includes('farmer'));
  assert.ok(!studentLinks.includes('farmer-dashboard'));
  assert.ok(!studentLinks.includes('researcher-dashboard'));

  const researcherLinks = getPrimaryNavLinksForScope('researcher', 'en').map((l) => l.section);
  assert.ok(researcherLinks.includes('researcher-dashboard'));
  assert.ok(researcherLinks.includes('student-research'));
  assert.ok(!researcherLinks.includes('farmer'));
  assert.ok(!researcherLinks.includes('farmer-dashboard'));
  assert.ok(!researcherLinks.includes('student-dashboard'));

  const studentHomeCards = getHomepageDirectoryCardsForScope('student', 35).map((c) => c.section);
  assert.ok(!studentHomeCards.includes('farmer'));
  assert.ok(!studentHomeCards.includes('crop-doctor'));

  const farmerBack = getAuthorizedBackDashboard('student-dashboard', 'farmer');
  assert.equal(farmerBack.backSection, 'farmer-dashboard');
  assert.equal(farmerBack.backLabel, 'Farmer Dashboard');
});

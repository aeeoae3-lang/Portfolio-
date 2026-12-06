import React, { useMemo, useState } from 'react';
import {
  ArrowDownAZ,
  ArrowLeft,
  ArrowRight,
  ArrowUpZA,
  BookOpenText,
  Bookmark,
  GraduationCap,
  Home,
  Microscope,
  Search,
  X
} from 'lucide-react';
import { Crop, SectionType } from '../types';
import {
  filterAndSortStudentCrops,
  getStudentBotanicalFamilies
} from '../utils/studentAgronomy';
import { PendingUnlockTarget } from '../utils/accessControl';
import { BrandLogo } from './BrandLogo';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';
import { useAuthAccess } from '../context/AuthAccessContext';

interface StudentCornerTableProps {
  crops: Crop[];
  bookmarkedIds: string[];
  isSignedIn?: boolean;
  onSelectCrop: (crop: Crop) => void;
  onNavigate: (section: SectionType) => void;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
  backSection?: SectionType;
  backLabel?: string;
}

export const StudentCornerTable: React.FC<StudentCornerTableProps> = ({
  crops,
  bookmarkedIds,
  isSignedIn = false,
  onSelectCrop,
  onNavigate,
  onRequestUnlock,
  backSection = 'student-dashboard',
  backLabel = 'Student Dashboard'
}) => {
  const { activeRoleScope } = useAuthAccess();
  const isResearcherView = activeRoleScope === 'researcher';
  const [selectedFamily, setSelectedFamily] = useState<string>('All Families');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const botanicalFamilyOptions = useMemo(
    () => getStudentBotanicalFamilies(crops),
    [crops]
  );

  const totalUniqueCrops = useMemo(
    () => botanicalFamilyOptions.reduce((sum, opt) => sum + opt.count, 0) || crops.length,
    [botanicalFamilyOptions, crops.length]
  );

  const tableRows = useMemo(
    () => filterAndSortStudentCrops(crops, selectedFamily, searchQuery, sortDirection),
    [crops, selectedFamily, searchQuery, sortDirection]
  );

  const savedCropsList = useMemo(
    () => crops.filter(c => bookmarkedIds.includes(c.id)),
    [crops, bookmarkedIds]
  );

  const hasActiveControls = selectedFamily !== 'All Families' || searchQuery.trim().length > 0;
  const studentUnlockTarget: PendingUnlockTarget = {
    type: 'section',
    section: 'student',
    title: 'Student Corner Agronomic Reference Table'
  };

  return (
    <section
      className="py-8 sm:py-12 bg-agro-bg text-agro-text"
      aria-labelledby="student-corner-heading"
      data-testid="student-corner-section"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Back Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate(backSection)}
            data-testid="student-corner-back-dashboard-btn"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-agro-gold" />
            <span>Back to {backLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            data-testid="student-corner-back-home-btn"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4 text-agro-gold" />
            <span>Home</span>
          </button>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-1.5">
              <BrandLogo size="sm" alt="AgroVya official brand logo" />
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-agro-gold">
                AgroVya · Agricultural Reference Database
              </p>
            </div>
            <h1
              id="student-corner-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-agro-text"
            >
              {isResearcherView ? 'Crop Research Matrix' : 'Student Corner'}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-agro-muted max-w-2xl">
              {isSignedIn
                ? `Structured agronomic reference table covering botanical nomenclature, plant families, seed rates, crop spacing, sowing windows, fertilizer doses, irrigation, and harvesting across ${totalUniqueCrops} crops.`
                : `Browse crop nomenclature, botanical families, categories, and growing seasons across ${totalUniqueCrops} crops. Sign in to unlock seed rate, spacing, fertilizer, irrigation, and harvesting schedules.`}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('student-research')}
              data-testid="student-corner-open-research-hub-btn"
              className="px-4 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Microscope className="w-4 h-4 text-agro-bg" />
              <span>{isResearcherView ? 'Research Papers & Logs' : 'Student & Research Hub'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('glossary')}
              className="px-4 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <BookOpenText className="w-4 h-4 text-agro-gold" />
              <span>Agricultural Glossary</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="px-4 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-agro-gold" />
              <span>{isResearcherView ? 'Research Library' : 'Study Briefs'}</span>
            </button>
          </div>
        </div>

        {/* Unlock Banner for Agronomic Specification Columns when Logged Out */}
        {!isSignedIn && (
          <UnlockKnowledgePrompt
            compact
            contextLabel="Full 13-Column Agronomy Reference Table"
            testId="student-corner-unlock-prompt"
            onLoginClick={() => onRequestUnlock?.('signin', studentUnlockTarget)}
            onCreateAccountClick={() => onRequestUnlock?.('register', studentUnlockTarget)}
          />
        )}

        {/* Saved Study Crops Quick Jump */}
        {isSignedIn && savedCropsList.length > 0 && (
          <div className="bg-agro-card rounded-2xl p-4 sm:p-5 border border-agro-border">
            <h2 className="text-xs sm:text-sm font-bold text-agro-gold flex items-center gap-2 mb-2.5">
              <Bookmark className="w-4 h-4" />
              <span>Bookmarked Study Crops ({savedCropsList.length})</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {savedCropsList.map(c => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCrop(c)}
                  className="px-3 py-1.5 rounded-lg bg-agro-surface hover:bg-agro-gold hover:text-agro-bg text-xs font-semibold text-agro-text border border-agro-border transition-colors cursor-pointer"
                >
                  {c.commonName} <span className="italic opacity-80">({c.scientificName})</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Botanical Family Filter + Live Search Toolbar */}
        <div className="bg-agro-card rounded-2xl p-4 sm:p-5 border border-agro-border shadow-2xs space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="student-family-select"
                  className="block text-xs font-bold uppercase tracking-wider text-agro-gold"
                >
                  Botanical Family
                </label>
                {selectedFamily !== 'All Families' && (
                  <button
                    type="button"
                    onClick={() => setSelectedFamily('All Families')}
                    data-testid="student-clear-family-btn"
                    className="text-xs font-bold text-agro-gold hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                    <span>Clear Filter</span>
                  </button>
                )}
              </div>
              <select
                id="student-family-select"
                value={selectedFamily}
                onChange={(e) => setSelectedFamily(e.target.value)}
                data-testid="botanical-family-select"
                className="w-full px-3.5 py-2.5 rounded-xl bg-agro-surface border border-agro-border text-sm font-semibold text-agro-text focus:outline-hidden focus:border-agro-gold cursor-pointer"
              >
                <option value="All Families">All Families ({totalUniqueCrops})</option>
                {botanicalFamilyOptions.map(({ family, count }) => (
                  <option key={family} value={family}>
                    {family} ({count})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-7">
              <label
                htmlFor="student-crop-search"
                className="block text-xs font-bold uppercase tracking-wider text-agro-muted mb-1.5"
              >
                Search Crop or Botanical Name
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-agro-gold absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="student-crop-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by crop name or botanical binomial (e.g., Wheat, Triticum aestivum)..."
                  data-testid="student-family-search"
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    data-testid="student-clear-search-btn"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-agro-muted hover:text-agro-text hover:bg-agro-hover cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-agro-border flex flex-wrap items-center justify-between gap-2 text-xs text-agro-muted">
            <div className="flex flex-wrap items-center gap-2" data-testid="student-family-heading">
              <span className="font-bold text-agro-gold">
                {selectedFamily === 'All Families' ? 'All Botanical Families' : `Family: ${selectedFamily}`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Showing <strong className="text-agro-text">{tableRows.length}</strong> of{' '}
                <strong className="text-agro-text">{totalUniqueCrops}</strong> crops
              </span>
              <span aria-hidden="true">·</span>
              <span>Sorted alphabetically by Crop Name ({sortDirection === 'asc' ? 'A–Z' : 'Z–A'})</span>
            </div>

            {hasActiveControls && (
              <button
                type="button"
                onClick={() => {
                  setSelectedFamily('All Families');
                  setSearchQuery('');
                }}
                data-testid="student-reset-all-btn"
                className="font-bold text-agro-gold hover:underline cursor-pointer"
              >
                Reset Filter &amp; Search
              </button>
            )}
          </div>
        </div>

        {/* Reference Database Table */}
        {tableRows.length === 0 ? (
          <div className="bg-agro-card rounded-2xl p-10 text-center border border-agro-border">
            <GraduationCap className="w-10 h-10 text-agro-gold mx-auto mb-2.5 opacity-90" />
            <p className="text-base font-bold text-agro-text">
              No matching crops found in the agricultural database
            </p>
            <p className="text-sm text-agro-muted mt-1">
              Try clearing your search term or switching Botanical Family back to All Families.
            </p>
            {hasActiveControls && (
              <button
                type="button"
                onClick={() => {
                  setSelectedFamily('All Families');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold cursor-pointer"
              >
                Show All Crops
              </button>
            )}
          </div>
        ) : (
          <div className="bg-agro-card rounded-2xl border border-agro-border shadow-xs overflow-hidden">
            <div className="px-3.5 py-2 bg-agro-surface border-b border-agro-border flex items-center justify-between text-[11px] font-semibold text-agro-gold lg:hidden">
              <span>
                {isSignedIn
                  ? 'Scroll horizontally to inspect all 13 agronomic columns'
                  : 'Scroll horizontally to inspect public botanical columns'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </div>
            <div
              className="overflow-x-auto max-h-[72vh] overflow-y-auto"
              data-testid="student-table-scroll-container"
            >
              <table
                className="w-full border-separate border-spacing-0 text-left text-xs sm:text-[13px] text-agro-text"
                data-testid="student-agronomy-table"
              >
                <thead className="sticky top-0 z-10 bg-agro-bg text-agro-text shadow-2xs">
                  <tr>
                    <th
                      scope="col"
                      className="px-2 sm:px-3 py-3 font-bold whitespace-nowrap border-b border-r border-agro-border text-agro-gold text-center w-11 sm:w-14"
                    >
                      Sr. No.
                    </th>
                    <th
                      scope="col"
                      className="px-2.5 sm:px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-agro-border min-w-[115px] sm:min-w-[165px]"
                    >
                      <button
                        type="button"
                        onClick={() => setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))}
                        className="inline-flex items-center gap-1.5 text-agro-gold hover:text-agro-text transition-colors cursor-pointer"
                        title={`Sort by Crop Name (${sortDirection === 'asc' ? 'Z–A' : 'A–Z'})`}
                        data-testid="student-sort-crop-name"
                      >
                        <span>Crop Name</span>
                        {sortDirection === 'asc' ? (
                          <ArrowDownAZ className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <ArrowUpZA className="w-3.5 h-3.5 shrink-0" />
                        )}
                      </button>
                    </th>
                    <th
                      scope="col"
                      className="px-2.5 sm:px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-agro-border text-agro-gold min-w-[120px] sm:min-w-[170px]"
                    >
                      Botanical Name
                    </th>
                    <th
                      scope="col"
                      className="px-2 sm:px-3 py-3 font-bold whitespace-nowrap border-b border-r border-agro-border text-agro-gold text-center"
                    >
                      View Details (→)
                    </th>
                    <th
                      scope="col"
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-agro-border text-agro-gold min-w-[130px]"
                    >
                      Botanical Family
                    </th>
                    <th
                      scope="col"
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-agro-border text-agro-gold min-w-[155px]"
                    >
                      Crop Category
                    </th>
                    <th
                      scope="col"
                      className={`px-3.5 py-3 font-bold whitespace-nowrap border-b ${isSignedIn ? 'border-r' : ''} border-agro-border text-agro-gold min-w-[180px]`}
                    >
                      Crop Season
                    </th>

                    {isSignedIn && (
                      <>
                        <th
                          scope="col"
                          className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-agro-border text-agro-gold min-w-[190px]"
                        >
                          Seed Rate
                        </th>
                        <th
                          scope="col"
                          className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-agro-border text-agro-gold min-w-[165px]"
                        >
                          Spacing
                        </th>
                        <th
                          scope="col"
                          className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-agro-border text-agro-gold min-w-[175px]"
                        >
                          Sowing Time
                        </th>
                        <th
                          scope="col"
                          className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-agro-border text-agro-gold min-w-[230px]"
                        >
                          Fertilizer Recommendation
                        </th>
                        <th
                          scope="col"
                          className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-agro-border text-agro-gold min-w-[220px]"
                        >
                          Irrigation
                        </th>
                        <th
                          scope="col"
                          className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-agro-border text-agro-gold min-w-[240px]"
                        >
                          Harvesting
                        </th>
                      </>
                    )}
                  </tr>
                </thead>

                <tbody>
                  {tableRows.map((row) => (
                    <tr
                      key={row.id}
                      data-testid={`student-row-${row.id}`}
                      className="bg-agro-card even:bg-agro-surface hover:bg-agro-hover transition-colors align-top"
                    >
                      <td className="px-3 py-2.5 border-b border-r border-agro-border text-center font-semibold text-agro-muted tabular-nums whitespace-nowrap">
                        {row.srNo}
                      </td>
                      <td className="px-3.5 py-2.5 border-b border-r border-agro-border font-bold text-agro-text">
                        {row.cropName}
                      </td>
                      <td className="px-3.5 py-2.5 border-b border-r border-agro-border italic font-serif text-agro-gold">
                        {row.botanicalName}
                      </td>
                      <td className="px-3 py-2 border-b border-r border-agro-border text-center align-middle">
                        <button
                          type="button"
                          onClick={() => onSelectCrop(row.crop)}
                          aria-label={`View details for ${row.cropName}`}
                          title={`Open ${row.cropName} profile`}
                          data-testid={`student-view-detail-${row.id}`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-agro-gold hover:bg-agro-gold-hover text-agro-bg shadow-2xs transition-colors cursor-pointer"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </td>
                      <td className="px-3.5 py-2.5 border-b border-r border-agro-border font-medium text-agro-text whitespace-nowrap">
                        {row.botanicalFamily}
                      </td>
                      <td className="px-3.5 py-2.5 border-b border-r border-agro-border text-agro-muted whitespace-nowrap">
                        {row.cropCategory}
                      </td>
                      <td
                        className={`px-3.5 py-2.5 border-b ${isSignedIn ? 'border-r' : ''} border-agro-border text-agro-muted leading-snug`}
                      >
                        {row.cropSeason}
                      </td>

                      {isSignedIn && (
                        <>
                          <td className="px-3.5 py-2.5 border-b border-r border-agro-border text-agro-text/95 leading-snug">
                            {row.seedRate}
                          </td>
                          <td className="px-3.5 py-2.5 border-b border-r border-agro-border text-agro-text/95 leading-snug">
                            {row.spacing}
                          </td>
                          <td className="px-3.5 py-2.5 border-b border-r border-agro-border text-agro-text/95 leading-snug">
                            {row.sowingTime}
                          </td>
                          <td className="px-3.5 py-2.5 border-b border-r border-agro-border text-agro-text/95 leading-snug">
                            {row.fertilizerRecommendation}
                          </td>
                          <td className="px-3.5 py-2.5 border-b border-r border-agro-border text-agro-text/95 leading-snug">
                            {row.irrigation}
                          </td>
                          <td className="px-3.5 py-2.5 border-b border-agro-border text-agro-text/95 leading-snug">
                            {row.harvesting}
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

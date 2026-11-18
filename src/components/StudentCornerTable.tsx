import React, { useMemo, useState } from 'react';
import {
  ArrowDownAZ,
  ArrowRight,
  ArrowUpZA,
  BookOpenText,
  Bookmark,
  GraduationCap,
  Microscope,
  Search,
  X
} from 'lucide-react';
import { Crop, SectionType } from '../types';
import {
  filterAndSortStudentCrops,
  getStudentBotanicalFamilies
} from '../utils/studentAgronomy';

interface StudentCornerTableProps {
  crops: Crop[];
  bookmarkedIds: string[];
  onSelectCrop: (crop: Crop) => void;
  onNavigate: (section: SectionType) => void;
}

export const StudentCornerTable: React.FC<StudentCornerTableProps> = ({
  crops,
  bookmarkedIds,
  onSelectCrop,
  onNavigate
}) => {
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

  return (
    <section
      className="py-8 sm:py-12 bg-[#F5F3E8]"
      aria-labelledby="student-corner-heading"
      data-testid="student-corner-section"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#72A85B] mb-1">
              Agricultural Reference Database
            </p>
            <h1
              id="student-corner-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#26352D]"
            >
              Student Corner
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-[#26352D]/75 max-w-2xl">
              Structured agronomic reference table covering botanical nomenclature, plant families, seed rates, crop spacing, sowing windows, fertilizer doses, irrigation, and harvesting across {totalUniqueCrops} crops.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('student-research')}
              data-testid="student-corner-open-research-hub-btn"
              className="px-4 py-2 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Microscope className="w-4 h-4 text-[#D9A441]" />
              <span>Student &amp; Research Hub</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('glossary')}
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#F5F3E8] text-[#26352D] border border-[#E5E8DD] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <BookOpenText className="w-4 h-4 text-[#174D35]" />
              <span>Agricultural Glossary</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#F5F3E8] text-[#26352D] border border-[#E5E8DD] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-[#174D35]" />
              <span>Study Briefs</span>
            </button>
          </div>
        </div>

        {/* Saved Study Crops Quick Jump */}
        {savedCropsList.length > 0 && (
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
            <h2 className="text-xs sm:text-sm font-bold text-[#174D35] flex items-center gap-2 mb-2.5">
              <Bookmark className="w-4 h-4" />
              <span>Bookmarked Study Crops ({savedCropsList.length})</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {savedCropsList.map(c => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCrop(c)}
                  className="px-3 py-1.5 rounded-lg bg-[#F5F3E8] hover:bg-[#174D35] hover:text-white text-xs font-semibold text-[#26352D] border border-[#E5E8DD] transition-colors cursor-pointer"
                >
                  {c.commonName} <span className="italic opacity-80">({c.scientificName})</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ONLY Filter (Botanical Family) + Live Search Toolbar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD] shadow-2xs space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            {/* Botanical Family Filter — ONLY FILTER */}
            <div className="md:col-span-5">
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="student-family-select"
                  className="block text-xs font-bold uppercase tracking-wider text-[#174D35]"
                >
                  Botanical Family
                </label>
                {selectedFamily !== 'All Families' && (
                  <button
                    type="button"
                    onClick={() => setSelectedFamily('All Families')}
                    data-testid="student-clear-family-btn"
                    className="text-xs font-bold text-[#174D35] hover:text-[#103826] underline inline-flex items-center gap-1 cursor-pointer"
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F3E8]/70 border border-[#E5E8DD] text-sm font-semibold text-[#26352D] focus:outline-hidden focus:border-[#174D35] focus:bg-white cursor-pointer"
              >
                <option value="All Families">
                  All Families ({totalUniqueCrops})
                </option>
                {botanicalFamilyOptions.map(({ family, count }) => (
                  <option key={family} value={family}>
                    {family} ({count})
                  </option>
                ))}
              </select>
            </div>

            {/* Live Search: Crop Name & Botanical Name */}
            <div className="md:col-span-7">
              <label
                htmlFor="student-crop-search"
                className="block text-xs font-bold uppercase tracking-wider text-[#26352D]/70 mb-1.5"
              >
                Search Crop or Botanical Name
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#72A85B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="student-crop-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by crop name or botanical binomial (e.g., Wheat, Triticum aestivum)..."
                  data-testid="student-family-search"
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#F5F3E8]/70 border border-[#E5E8DD] text-sm text-[#26352D] placeholder-[#26352D]/45 focus:outline-hidden focus:border-[#174D35] focus:bg-white"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    data-testid="student-clear-search-btn"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#26352D]/55 hover:text-[#26352D] hover:bg-[#E5E8DD]/50 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Results Summary Bar */}
          <div className="pt-2 border-t border-[#E5E8DD]/80 flex flex-wrap items-center justify-between gap-2 text-xs text-[#26352D]/75">
            <div className="flex flex-wrap items-center gap-2" data-testid="student-family-heading">
              <span className="font-bold text-[#174D35]">
                {selectedFamily === 'All Families' ? 'All Botanical Families' : `Family: ${selectedFamily}`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Showing <strong className="text-[#26352D]">{tableRows.length}</strong> of{' '}
                <strong className="text-[#26352D]">{totalUniqueCrops}</strong> crops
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
                className="font-bold text-[#174D35] hover:underline cursor-pointer"
              >
                Reset Filter &amp; Search
              </button>
            )}
          </div>
        </div>

        {/* Reference Database Table */}
        {tableRows.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-[#E5E8DD]">
            <GraduationCap className="w-10 h-10 text-[#72A85B] mx-auto mb-2.5 opacity-80" />
            <p className="text-base font-bold text-[#26352D]">
              No matching crops found in the agricultural database
            </p>
            <p className="text-sm text-[#26352D]/70 mt-1">
              Try clearing your search term or switching Botanical Family back to All Families.
            </p>
            {hasActiveControls && (
              <button
                type="button"
                onClick={() => {
                  setSelectedFamily('All Families');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-xs font-bold cursor-pointer"
              >
                Show All Crops
              </button>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#E5E8DD] shadow-xs overflow-hidden">
            <div className="px-3.5 py-2 bg-[#F5F3E8]/70 border-b border-[#E5E8DD] flex items-center justify-between text-[11px] font-semibold text-[#174D35] lg:hidden">
              <span>Scroll horizontally to inspect all 13 agronomic columns</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </div>
            <div
              className="overflow-x-auto max-h-[72vh] overflow-y-auto"
              data-testid="student-table-scroll-container"
            >
              <table
                className="w-full border-separate border-spacing-0 text-left text-xs sm:text-[13px] text-[#26352D]"
                data-testid="student-agronomy-table"
              >
                <thead className="sticky top-0 z-10 bg-[#174D35] text-white shadow-2xs">
                  <tr>
                    <th
                      scope="col"
                      className="px-2 sm:px-3 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 text-center w-11 sm:w-14"
                    >
                      Sr. No.
                    </th>
                    <th
                      scope="col"
                      className="px-2.5 sm:px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 min-w-[115px] sm:min-w-[165px]"
                    >
                      <button
                        type="button"
                        onClick={() => setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))}
                        className="inline-flex items-center gap-1.5 text-white hover:text-[#D9A441] transition-colors cursor-pointer"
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
                      className="px-2.5 sm:px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 min-w-[120px] sm:min-w-[170px]"
                    >
                      Botanical Name
                    </th>
                    <th
                      scope="col"
                      className="px-2 sm:px-3 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 text-center"
                    >
                      View Details (→)
                    </th>
                    <th
                      scope="col"
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 min-w-[130px]"
                    >
                      Botanical Family
                    </th>
                    <th
                      scope="col"
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 min-w-[155px]"
                    >
                      Crop Category
                    </th>
                    <th
                      scope="col"
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 min-w-[180px]"
                    >
                      Crop Season
                    </th>
                    <th
                      scope="col"
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 min-w-[190px]"
                    >
                      Seed Rate
                    </th>
                    <th
                      scope="col"
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 min-w-[165px]"
                    >
                      Spacing
                    </th>
                    <th
                      scope="col"
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 min-w-[175px]"
                    >
                      Sowing Time
                    </th>
                    <th
                      scope="col"
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 min-w-[230px]"
                    >
                      Fertilizer Recommendation
                    </th>
                    <th
                      scope="col"
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-r border-white/15 min-w-[220px]"
                    >
                      Irrigation
                    </th>
                    <th
                      scope="col"
                      className="px-3.5 py-3 font-bold whitespace-nowrap border-b border-white/15 min-w-[240px]"
                    >
                      Harvesting
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {tableRows.map((row) => (
                    <tr
                      key={row.id}
                      data-testid={`student-row-${row.id}`}
                      className="bg-white even:bg-[#F5F3E8]/55 hover:bg-[#72A85B]/10 transition-colors align-top"
                    >
                      {/* 1. Sr. No. */}
                      <td className="px-3 py-2.5 border-b border-r border-[#E5E8DD] text-center font-semibold text-[#26352D]/75 tabular-nums whitespace-nowrap">
                        {row.srNo}
                      </td>

                      {/* 2. Crop Name */}
                      <td className="px-3.5 py-2.5 border-b border-r border-[#E5E8DD] font-bold text-[#26352D]">
                        {row.cropName}
                      </td>

                      {/* 3. Botanical Name */}
                      <td className="px-3.5 py-2.5 border-b border-r border-[#E5E8DD] italic font-serif text-[#174D35]">
                        {row.botanicalName}
                      </td>

                      {/* 4. View Details (→) immediately after Botanical Name */}
                      <td className="px-3 py-2 border-b border-r border-[#E5E8DD] text-center align-middle">
                        <button
                          type="button"
                          onClick={() => onSelectCrop(row.crop)}
                          aria-label={`View agronomic details for ${row.cropName}`}
                          title={`Open ${row.cropName} agronomic profile`}
                          data-testid={`student-view-detail-${row.id}`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#174D35] hover:bg-[#103826] text-white shadow-2xs transition-colors cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#D9A441]"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </td>

                      {/* 5. Botanical Family */}
                      <td className="px-3.5 py-2.5 border-b border-r border-[#E5E8DD] font-medium text-[#26352D] whitespace-nowrap">
                        {row.botanicalFamily}
                      </td>

                      {/* 6. Crop Category */}
                      <td className="px-3.5 py-2.5 border-b border-r border-[#E5E8DD] text-[#26352D]/85 whitespace-nowrap">
                        {row.cropCategory}
                      </td>

                      {/* 7. Crop Season */}
                      <td className="px-3.5 py-2.5 border-b border-r border-[#E5E8DD] text-[#26352D]/85 leading-snug">
                        {row.cropSeason}
                      </td>

                      {/* 8. Seed Rate */}
                      <td className="px-3.5 py-2.5 border-b border-r border-[#E5E8DD] text-[#26352D]/90 leading-snug">
                        {row.seedRate}
                      </td>

                      {/* 9. Spacing */}
                      <td className="px-3.5 py-2.5 border-b border-r border-[#E5E8DD] text-[#26352D]/90 leading-snug">
                        {row.spacing}
                      </td>

                      {/* 10. Sowing Time */}
                      <td className="px-3.5 py-2.5 border-b border-r border-[#E5E8DD] text-[#26352D]/90 leading-snug">
                        {row.sowingTime}
                      </td>

                      {/* 11. Fertilizer Recommendation */}
                      <td className="px-3.5 py-2.5 border-b border-r border-[#E5E8DD] text-[#26352D]/90 leading-snug">
                        {row.fertilizerRecommendation}
                      </td>

                      {/* 12. Irrigation */}
                      <td className="px-3.5 py-2.5 border-b border-r border-[#E5E8DD] text-[#26352D]/90 leading-snug">
                        {row.irrigation}
                      </td>

                      {/* 13. Harvesting */}
                      <td className="px-3.5 py-2.5 border-b border-[#E5E8DD] text-[#26352D]/90 leading-snug">
                        {row.harvesting}
                      </td>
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

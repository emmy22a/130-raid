import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Moon, Search, Sun, X } from 'lucide-react';
import {
  ENCOUNTERS,
  EncounterId,
  ROLE_OPTIONS,
  RoleKey,
} from './data/remmorchantData';
import { RaidRouteMap } from './components/TacticalDiagrams';
import { EncounterView } from './components/EncounterView';

const STORAGE_REVIEWED = 'remmorchant_reviewed_v1';
const STORAGE_THEME = 'remmorchant_theme_v1';

interface SearchHit {
  encounterId: EncounterId;
  encounterTitle: string;
  sectionLabel: string;
  title: string;
  snippet: string;
}

export default function App() {
  const [activeEncounterId, setActiveEncounterId] = useState<EncounterId>('boss-1');
  const [selectedRole, setSelectedRole] = useState<RoleKey>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_THEME);
      if (saved === 'light') return false;
      if (saved === 'dark') return true;
    } catch {
      // ignore storage errors
    }
    return true;
  });

  const [reviewedIds, setReviewedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_REVIEWED);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const workspaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_REVIEWED, JSON.stringify(reviewedIds));
    } catch {
      // ignore
    }
  }, [reviewedIds]);

  const reviewedCounts = useMemo(() => {
    const map = {} as Record<EncounterId, { done: number; total: number }>;
    for (const enc of ENCOUNTERS) {
      const ids: string[] = [];
      if (enc.mechanics) {
        ids.push(...enc.mechanics.map((m) => m.id));
      }
      if (enc.subPhases) {
        for (const sp of enc.subPhases) {
          ids.push(...sp.mechanics.map((m) => m.id));
        }
      }
      if (enc.sidebosses) {
        for (const sb of enc.sidebosses) {
          ids.push(...sb.mechanics.map((m) => m.id));
        }
      }
      map[enc.id] = {
        total: ids.length,
        done: ids.filter((id) => reviewedIds[id]).length,
      };
    }
    return map;
  }, [reviewedIds]);

  useEffect(() => {
    if (searchQuery.trim()) return;
    const elements = ENCOUNTERS.map((e) => document.getElementById(e.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveEncounterId(visible[0].target.id as EncounterId);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [searchQuery]);

  const selectEncounter = (id: EncounterId, scroll = true) => {
    setActiveEncounterId(id);
    const wasSearching = Boolean(searchQuery.trim());
    if (wasSearching) {
      setSearchQuery('');
    }
    if (scroll) {
      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (workspaceRef.current) {
          workspaceRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      if (wasSearching) {
        window.requestAnimationFrame(scrollToTarget);
      } else {
        scrollToTarget();
      }
    }
  };

  const handleToggleReviewed = (mechanicId: string) => {
    setReviewedIds((prev) => ({
      ...prev,
      [mechanicId]: !prev[mechanicId],
    }));
  };

  const searchHits = useMemo<SearchHit[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const hits: SearchHit[] = [];

    for (const enc of ENCOUNTERS) {
      // Standard phases
      if (enc.phases) {
        for (const p of enc.phases) {
          if (
            p.title.toLowerCase().includes(q) ||
            p.summary.toLowerCase().includes(q) ||
            (p.threshold && p.threshold.toLowerCase().includes(q))
          ) {
            hits.push({
              encounterId: enc.id,
              encounterTitle: enc.title,
              sectionLabel: 'Phase Overview',
              title: p.title,
              snippet: p.summary,
            });
          }
        }
      }

      // Standard roles
      if (enc.roles) {
        for (const r of enc.roles) {
          if (
            r.label.toLowerCase().includes(q) ||
            r.guidance.toLowerCase().includes(q)
          ) {
            hits.push({
              encounterId: enc.id,
              encounterTitle: enc.title,
              sectionLabel: 'Role Strategy',
              title: r.label,
              snippet: r.guidance,
            });
          }
        }
      }

      // Standard mechanics
      if (enc.mechanics) {
        for (const m of enc.mechanics) {
          if (
            m.name.toLowerCase().includes(q) ||
            m.description.toLowerCase().includes(q) ||
            m.severityLabel.toLowerCase().includes(q) ||
            (m.timingOrTier && m.timingOrTier.toLowerCase().includes(q)) ||
            (m.quote && m.quote.toLowerCase().includes(q))
          ) {
            hits.push({
              encounterId: enc.id,
              encounterTitle: enc.title,
              sectionLabel: `Fight Mechanic · ${m.severityLabel}`,
              title: m.name,
              snippet: m.description,
            });
          }
        }
      }

      // Boss 1 Sub-phases
      if (enc.subPhases) {
        for (const sp of enc.subPhases) {
          if (sp.noteOnly && (sp.name.toLowerCase().includes(q) || sp.noteOnly.toLowerCase().includes(q))) {
            hits.push({
              encounterId: enc.id,
              encounterTitle: enc.title,
              sectionLabel: sp.name,
              title: sp.name,
              snippet: sp.noteOnly,
            });
          }
          for (const r of sp.roles) {
            if (
              r.label.toLowerCase().includes(q) ||
              r.guidance.toLowerCase().includes(q)
            ) {
              hits.push({
                encounterId: enc.id,
                encounterTitle: enc.title,
                sectionLabel: `${sp.name} · Role Strategy`,
                title: r.label,
                snippet: r.guidance,
              });
            }
          }
          for (const m of sp.mechanics) {
            if (
              m.name.toLowerCase().includes(q) ||
              m.description.toLowerCase().includes(q) ||
              m.severityLabel.toLowerCase().includes(q) ||
              (m.timingOrTier && m.timingOrTier.toLowerCase().includes(q))
            ) {
              hits.push({
                encounterId: enc.id,
                encounterTitle: enc.title,
                sectionLabel: `${sp.name} · ${m.severityLabel}`,
                title: m.name,
                snippet: m.description,
              });
            }
          }
        }
      }

      // Sidebosses
      if (enc.sidebosses) {
        for (const sb of enc.sidebosses) {
          if (
            sb.name.toLowerCase().includes(q) ||
            (sb.summary && sb.summary.toLowerCase().includes(q)) ||
            (sb.noteOnly && sb.noteOnly.toLowerCase().includes(q))
          ) {
            hits.push({
              encounterId: enc.id,
              encounterTitle: enc.title,
              sectionLabel: sb.code,
              title: sb.name,
              snippet: sb.summary || sb.noteOnly || '',
            });
          }
          for (const m of sb.mechanics) {
            if (
              m.name.toLowerCase().includes(q) ||
              m.description.toLowerCase().includes(q) ||
              m.severityLabel.toLowerCase().includes(q)
            ) {
              hits.push({
                encounterId: enc.id,
                encounterTitle: enc.title,
                sectionLabel: `${sb.name} · ${m.severityLabel}`,
                title: m.name,
                snippet: m.description,
              });
            }
          }
        }
      }
    }

    return hits;
  }, [searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] dark:bg-[#0F0E0D] text-[#1C1917] dark:text-[#E6DFD5]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#F7F4EE]/95 dark:bg-[#0F0E0D]/95 backdrop-blur-sm border-b border-[#DDD5C7] dark:border-[#2B2622]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-semibold tracking-wide text-[#1C1917] dark:text-[#F3EDE4] whitespace-nowrap shrink-0"
          >
            Remmorchant
          </a>

          {/* Encounter navigation links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium"
            aria-label="Encounter navigation"
          >
            {ENCOUNTERS.map((enc) => {
              const isActive = enc.id === activeEncounterId && !searchQuery.trim();
              return (
                <button
                  key={enc.id}
                  type="button"
                  onClick={() => selectEncounter(enc.id, true)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'border-[#8C5A1B] dark:border-[#C89B54] text-[#1C1917] dark:text-[#F3EDE4]'
                      : 'border-transparent text-[#6B6359] dark:text-[#9B9287] hover:text-[#1C1917] dark:hover:text-[#F3EDE4]'
                  }`}
                >
                  {enc.shortNav}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Hero Section — Editorial Split */}
      <section
        id="top"
        className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6B6359] dark:text-[#9B9287]">
                <span>12-Player Raid</span>
                <span aria-hidden="true">·</span>
                <span>Torech Ungol, Morgul Vale</span>
                <span aria-hidden="true">·</span>
                <span>Notes by Yaur / Naur (Angmar)</span>
              </div>

              <h1
                className="font-display font-semibold text-[#1C1917] dark:text-[#F3EDE4] mt-4 leading-[1.12] tracking-tight headline-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)' }}
              >
                Remmorchant, the Net of Darkness
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-[#463F39] dark:text-[#C5BCB0] mt-5 max-w-2xl">
                A 12-player Minas Morgul raid set deep within Torech Ungol. After the fall
                of Sauron, Celeborn leads a company into the abyss to confront Shelob—last
                child of Ungoliant—only to find Rûkhor the Pale Herald twisting her brood
                and the Ungoledain with dark sorcery.
              </p>

              <p className="text-xs text-[#6B6359] dark:text-[#9B9287] mt-3">
                Raid overview adapted from{' '}
                <a
                  href="https://lotro-wiki.com/wiki/Remmorchant"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-[#B5A897] dark:decoration-[#4A423A] hover:text-[#1C1917] dark:hover:text-[#F3EDE4] transition-colors"
                >
                  LOTRO-Wiki
                </a>
                .
              </p>
            </div>

            {/* Key Raid Numbers Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 mt-10 border-t border-[#DDD5C7] dark:border-[#2B2622]">
              <div>
                <div className="font-mono-tabular text-2xl font-semibold text-[#1C1917] dark:text-[#F3EDE4]">
                  4
                </div>
                <div className="text-xs text-[#6B6359] dark:text-[#9B9287] mt-0.5">
                  Primary Bosses
                </div>
              </div>
              <div>
                <div className="font-mono-tabular text-2xl font-semibold text-[#1C1917] dark:text-[#F3EDE4]">
                  3
                </div>
                <div className="text-xs text-[#6B6359] dark:text-[#9B9287] mt-0.5">
                  Wing Sidebosses
                </div>
              </div>
              <div>
                <div className="font-mono-tabular text-2xl font-semibold text-[#1C1917] dark:text-[#F3EDE4]">
                  52M × 2
                </div>
                <div className="text-xs text-[#6B6359] dark:text-[#9B9287] mt-0.5">
                  Boss 1 T5 Morale
                </div>
              </div>
              <div>
                <div className="font-mono-tabular text-2xl font-semibold text-[#1C1917] dark:text-[#F3EDE4]">
                  120
                </div>
                <div className="text-xs text-[#6B6359] dark:text-[#9B9287] mt-0.5">
                  Shelob Corruptions
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Clickable Remmorchant Descent Map */}
          <div className="lg:col-span-5">
            <RaidRouteMap
              activeEncounter={activeEncounterId}
              onSelectEncounter={(id) => selectEncounter(id, true)}
              reviewedCounts={reviewedCounts}
            />
          </div>
        </div>
      </section>

      {/* Operational Utility Ribbon — Role Filter, Search, Theme */}
      <div
        ref={workspaceRef}
        className="border-y border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/75 dark:bg-[#141210]"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Role Segmented Filter */}
          <div className="flex items-center gap-3 overflow-x-auto pb-1 lg:pb-0">
            <span className="text-xs font-medium text-[#6B6359] dark:text-[#9B9287] whitespace-nowrap shrink-0">
              Filter by role:
            </span>
            <div
              className="inline-flex items-center gap-1 p-1 bg-[#F7F4EE] dark:bg-[#0F0E0D] border border-[#DDD5C7] dark:border-[#2B2622]"
              role="group"
              aria-label="Filter raid duties by role"
            >
              {ROLE_OPTIONS.map((role) => {
                const active = selectedRole === role.key;
                return (
                  <button
                    key={role.key}
                    type="button"
                    onClick={() => setSelectedRole(role.key)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#8C5A1B] dark:bg-[#C89B54] text-[#F7F4EE] dark:text-[#0F0E0D]'
                        : 'text-[#575049] dark:text-[#A49B8F] hover:text-[#1C1917] dark:hover:text-[#F3EDE4]'
                    }`}
                  >
                    {role.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Theme Switch */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 lg:w-64">
              <Search
                className="w-3.5 h-3.5 text-[#7A7065] dark:text-[#8E857B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search mechanics, ooze, T10..."
                aria-label="Search Remmorchant mechanics and roles"
                className="w-full pl-9 pr-8 py-2 text-xs bg-[#F7F4EE] dark:bg-[#0F0E0D] border border-[#CFC5B4] dark:border-[#2B2622] text-[#1C1917] dark:text-[#F0EAE1] placeholder:text-[#8E8477] dark:placeholder:text-[#665E56] focus:outline-none focus:border-[#8C5A1B] dark:focus:border-[#C89B54]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B6359] dark:text-[#9B9287] hover:text-[#1C1917] dark:hover:text-[#F0EAE1] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? 'Switch to light parchment theme' : 'Switch to dark obsidian theme'}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#F7F4EE] dark:bg-[#0F0E0D] border border-[#CFC5B4] dark:border-[#2B2622] text-[#1C1917] dark:text-[#E6DFD5] hover:border-[#8C5A1B] dark:hover:border-[#C89B54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDark ? 'Parchment' : 'Obsidian'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Chapter Quick-Jump (non-sticky so mobile sticky height stays strictly under 15%) */}
      <div className="md:hidden border-b border-[#DDD5C7] dark:border-[#2B2622] px-5 py-3 overflow-x-auto">
        <div className="inline-flex items-center gap-2">
          {ENCOUNTERS.map((enc) => {
            const active = enc.id === activeEncounterId && !searchQuery.trim();
            return (
              <button
                key={enc.id}
                type="button"
                onClick={() => selectEncounter(enc.id, true)}
                className={`px-3 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#8C5A1B] dark:bg-[#C89B54] border-[#8C5A1B] dark:border-[#C89B54] text-[#F7F4EE] dark:text-[#0F0E0D]'
                    : 'border-[#CFC5B4] dark:border-[#2B2622] text-[#575049] dark:text-[#A49B8F]'
                }`}
              >
                {enc.index}. {enc.shortNav}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-10 lg:py-14">
        {searchQuery.trim() ? (
          <section aria-label="Search results">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-[#DDD5C7] dark:border-[#2B2622]">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F3EDE4]">
                  Search Results for “{searchQuery.trim()}”
                </h2>
                <p className="text-xs text-[#6B6359] dark:text-[#9B9287] mt-1 font-mono-tabular">
                  {searchHits.length} matching {searchHits.length === 1 ? 'entry' : 'entries'} across Remmorchant
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-3.5 py-2 text-xs font-semibold border border-[#CFC5B4] dark:border-[#342E29] text-[#1C1917] dark:text-[#E6DFD5] hover:border-[#8C5A1B] dark:hover:border-[#C89B54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Clear Search
              </button>
            </div>

            {searchHits.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-base text-[#463F39] dark:text-[#C5BCB0]">
                  No mechanics, roles, or bosses matched “{searchQuery.trim()}”.
                </p>
                <p className="text-xs text-[#6B6359] dark:text-[#9B9287] mt-1">
                  Try searching for terms like “oathies”, “puddle”, “CJ”, “T10”, “ooze”, “web”, or “bottle”.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#E4DDD0] dark:divide-[#24201C] mt-2">
                {searchHits.map((hit, idx) => (
                  <article
                    key={`${hit.encounterId}-${hit.title}-${idx}`}
                    className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#6B6359] dark:text-[#9B9287]">
                        <span className="font-semibold text-[#8C5A1B] dark:text-[#C89B54]">
                          {hit.encounterTitle}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{hit.sectionLabel}</span>
                      </div>
                      <h3 className="text-base font-semibold text-[#1C1917] dark:text-[#F0EAE1] mt-1">
                        {hit.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#3A342E] dark:text-[#CFC6BA] mt-1 max-w-prose">
                        {hit.snippet}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectEncounter(hit.encounterId, true)}
                      className="self-start px-3.5 py-2 text-xs font-semibold border border-[#CFC5B4] dark:border-[#342E29] text-[#1C1917] dark:text-[#E6DFD5] hover:border-[#8C5A1B] dark:hover:border-[#C89B54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Open Encounter
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        ) : (
          <div className="divide-y divide-[#DDD5C7] dark:divide-[#2B2622]">
            {ENCOUNTERS.map((enc, idx) => (
              <section
                key={enc.id}
                id={enc.id}
                className={`scroll-mt-24 ${idx === 0 ? 'pb-16 lg:pb-20' : 'py-16 lg:py-20'} ${
                  idx === ENCOUNTERS.length - 1 ? 'pb-4 lg:pb-6' : ''
                }`}
              >
                <EncounterView
                  encounter={enc}
                  selectedRole={selectedRole}
                  reviewedIds={reviewedIds}
                  onToggleReviewed={handleToggleReviewed}
                />
              </section>
            ))}
          </div>
        )}
      </main>

      {/* Quiet Archival Colophon Footer */}
      <footer className="border-t border-[#DDD5C7] dark:border-[#2B2622] mt-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B6359] dark:text-[#9B9287]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-display font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
              Remmorchant Notes
            </span>
            <span aria-hidden="true">·</span>
            <span>By Yaur/Naur (Angmar)</span>
            <span aria-hidden="true">·</span>
            <span className="italic">Valsh is a slacker</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {ENCOUNTERS.map((enc) => (
              <button
                key={enc.id}
                type="button"
                onClick={() => selectEncounter(enc.id, true)}
                className="hover:text-[#1C1917] dark:hover:text-[#F3EDE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {enc.shortNav}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

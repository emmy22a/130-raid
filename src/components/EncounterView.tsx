import React, { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import {
  BossEncounter,
  FightMechanic,
  MechanicSeverity,
  RoleDuty,
  RoleKey,
} from '../data/remmorchantData';
import {
  Boss1Diagram,
  Boss2Diagram,
  Boss3Diagram,
  Boss4Diagram,
} from './TacticalDiagrams';
import {
  BeetleSpawnTimer,
  RukhorStackWidget,
  ShelobToolsWidget,
} from './EncounterTimers';

interface EncounterViewProps {
  encounter: BossEncounter;
  selectedRole: RoleKey;
  reviewedIds: Record<string, boolean>;
  onToggleReviewed: (mechanicId: string) => void;
}

function severityTextClass(severity: MechanicSeverity): string {
  switch (severity) {
    case 'wipe-risk':
      return 'text-[#A6352C] dark:text-[#E07368] font-semibold';
    case 'tank-swap':
    case 'burn-window':
      return 'text-[#8C5A1B] dark:text-[#D5AA65] font-semibold';
    case 'interrupt':
    case 'cleanse':
      return 'text-[#7C4C15] dark:text-[#C89B54] font-semibold';
    case 'add-priority':
      return 'text-[#4E6B36] dark:text-[#8FB570] font-semibold';
    case 'positioning':
    default:
      return 'text-[#4A433C] dark:text-[#C5BCB0] font-semibold';
  }
}

const RoleStrategyLedger: React.FC<{
  roles: RoleDuty[];
  selectedRole: RoleKey;
}> = ({ roles, selectedRole }) => {
  if (roles.length === 0) return null;

  const sortedRoles =
    selectedRole === 'all'
      ? roles
      : [
          ...roles.filter((r) => r.role === selectedRole),
          ...roles.filter((r) => r.role !== selectedRole),
        ];

  return (
    <section className="mt-10" aria-label="Role specific strategies">
      <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#DDD5C7] dark:border-[#2B2622]">
        <h3 className="font-display text-lg font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
          Role Specific Strategy
        </h3>
        <span className="text-xs text-[#6B6359] dark:text-[#9B9287]">
          {selectedRole === 'all' ? '5 Raid Roles' : 'Filtered to active role first'}
        </span>
      </div>

      <dl className="divide-y divide-[#E4DDD0] dark:divide-[#24201C]">
        {sortedRoles.map((duty) => {
          const isHighlighted = selectedRole !== 'all' && duty.role === selectedRole;
          const isMuted = selectedRole !== 'all' && duty.role !== selectedRole;

          return (
            <div
              key={duty.role}
              className={`grid grid-cols-1 sm:grid-cols-[176px_1fr] gap-2 sm:gap-6 py-4 px-3 -mx-3 transition-colors ${
                isHighlighted
                  ? 'bg-[#EFEAE1] dark:bg-[#1B1815]'
                  : isMuted
                  ? 'opacity-65'
                  : ''
              }`}
            >
              <dt className="text-sm font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
                <div>{duty.label}</div>
                {isHighlighted && (
                  <div className="text-xs font-medium text-[#8C5A1B] dark:text-[#C89B54] mt-0.5">
                    Your Selected Role
                  </div>
                )}
              </dt>
              <dd className="text-[15px] leading-relaxed text-[#2F2A26] dark:text-[#D8D0C5]">
                {duty.guidance}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
};

const MechanicsLedger: React.FC<{
  title?: string;
  mechanics: FightMechanic[];
  selectedRole: RoleKey;
  reviewedIds: Record<string, boolean>;
  onToggleReviewed: (id: string) => void;
}> = ({
  title = 'Fight Mechanics',
  mechanics,
  selectedRole,
  reviewedIds,
  onToggleReviewed,
}) => {
  if (mechanics.length === 0) return null;

  return (
    <section className="mt-10" aria-label={title}>
      <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#DDD5C7] dark:border-[#2B2622]">
        <h3 className="font-display text-lg font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
          {title}
        </h3>
        <span className="font-mono-tabular text-xs text-[#6B6359] dark:text-[#9B9287]">
          {mechanics.filter((m) => reviewedIds[m.id]).length} / {mechanics.length} reviewed
        </span>
      </div>

      <div className="divide-y divide-[#E4DDD0] dark:divide-[#24201C]">
        {mechanics.map((mech) => {
          const isReviewed = Boolean(reviewedIds[mech.id]);
          const relevantToRole =
            selectedRole !== 'all' &&
            mech.rolesAffected &&
            mech.rolesAffected.includes(selectedRole);

          return (
            <article
              key={mech.id}
              className={`py-5 transition-colors ${
                relevantToRole
                  ? 'bg-[#EFEAE1]/70 dark:bg-[#191613] px-4 -mx-4'
                  : ''
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs">
                    <span className={severityTextClass(mech.severity)}>
                      {mech.severityLabel}
                    </span>
                    {mech.timingOrTier && (
                      <>
                        <span aria-hidden="true" className="text-[#A89E91] dark:text-[#5B534B]">
                          ·
                        </span>
                        <span className="font-mono-tabular text-[#6B6359] dark:text-[#A49B8F]">
                          {mech.timingOrTier}
                        </span>
                      </>
                    )}
                    {relevantToRole && (
                      <>
                        <span aria-hidden="true" className="text-[#A89E91] dark:text-[#5B534B]">
                          ·
                        </span>
                        <span className="text-[#8C5A1B] dark:text-[#C89B54] font-medium">
                          Applies to your role
                        </span>
                      </>
                    )}
                  </div>

                  <h4 className="text-base font-semibold text-[#1C1917] dark:text-[#F0EAE1] mt-1">
                    {mech.name}
                  </h4>

                  {mech.quote && (
                    <p className="font-display italic text-sm text-[#8C5A1B] dark:text-[#D5AA65] mt-1.5">
                      Shouts first: {mech.quote}
                    </p>
                  )}

                  <p className="text-[15px] leading-relaxed text-[#3A342E] dark:text-[#CFC6BA] mt-1.5 max-w-prose">
                    {mech.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleReviewed(mech.id)}
                  aria-pressed={isReviewed}
                  aria-label={`Mark ${mech.name} as reviewed`}
                  className={`mt-1 w-9 h-9 flex items-center justify-center border transition-colors shrink-0 cursor-pointer ${
                    isReviewed
                      ? 'bg-[#8C5A1B] dark:bg-[#C89B54] border-[#8C5A1B] dark:border-[#C89B54] text-[#F7F4EE] dark:text-[#0F0E0D]'
                      : 'border-[#CFC5B4] dark:border-[#342E29] text-[#6B6359] dark:text-[#7D746A] hover:border-[#8C5A1B] dark:hover:border-[#C89B54]'
                  }`}
                  title={isReviewed ? 'Reviewed' : 'Mark as reviewed'}
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export const EncounterView: React.FC<EncounterViewProps> = ({
  encounter,
  selectedRole,
  reviewedIds,
  onToggleReviewed,
}) => {
  const [boss1Tab, setBoss1Tab] = useState<'all' | 'lightning' | 'acid' | 'fire'>('all');

  const visibleSubPhases = encounter.subPhases
    ? boss1Tab === 'all'
      ? encounter.subPhases
      : encounter.subPhases.filter((sp) => sp.id === boss1Tab)
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Main Editorial Column (8 cols) */}
      <div className="lg:col-span-8 min-w-0">
        {/* Chapter Header */}
        <header className="pb-6 border-b border-[#DDD5C7] dark:border-[#2B2622]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6B6359] dark:text-[#9B9287]">
            <span className="font-mono-tabular font-semibold text-[#8C5A1B] dark:text-[#C89B54]">
              Chapter {encounter.index}
            </span>
            {encounter.metaLine.map((item, idx) => (
              <React.Fragment key={idx}>
                <span aria-hidden="true">·</span>
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F3EDE4] mt-3 headline-balance">
            {encounter.title}
          </h2>

          {encounter.epithet && (
            <p className="font-display text-base text-[#6B6359] dark:text-[#A49B8F] mt-1.5">
              {encounter.epithet}
              {encounter.authorCredit ? ` — ${encounter.authorCredit}` : ''}
            </p>
          )}
        </header>

        {/* Key Thresholds / Morale Strip */}
        {encounter.moraleMarkers && encounter.moraleMarkers.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-b border-[#DDD5C7] dark:border-[#2B2622]">
            {encounter.moraleMarkers.map((marker) => (
              <div key={marker.label}>
                <div className="font-mono-tabular text-xl font-semibold text-[#8C5A1B] dark:text-[#C89B54]">
                  {marker.percent}
                </div>
                <div className="text-xs text-[#6B6359] dark:text-[#9B9287] mt-0.5">
                  {marker.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* BOSS 1 MULTI-SUBPHASE VIEW */}
        {encounter.subPhases && (
          <div className="mt-8">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE1] dark:bg-[#171513] border border-[#DDD5C7] dark:border-[#2B2622]"
              role="tablist"
              aria-label="Bratha Tasakh phases"
            >
              {(
                [
                  { id: 'all', label: 'All Phases' },
                  { id: 'lightning', label: 'Lightning Phase' },
                  { id: 'acid', label: 'Acid Phase' },
                  { id: 'fire', label: 'Fire Phase' },
                ] as const
              ).map((tab) => {
                const active = boss1Tab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setBoss1Tab(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#8C5A1B] dark:bg-[#C89B54] text-[#F7F4EE] dark:text-[#0F0E0D]'
                        : 'text-[#575049] dark:text-[#A49B8F] hover:text-[#1C1917] dark:hover:text-[#F0EAE1]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-12 mt-8">
              {visibleSubPhases.map((sp) => (
                <div
                  key={sp.id}
                  className="pt-2 border-t border-[#DDD5C7] dark:border-[#2B2622] first:border-t-0 first:pt-0"
                >
                  <div className="mt-4">
                    <h3 className="font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F0EAE1]">
                      {sp.name}
                    </h3>
                    {sp.subtitle && (
                      <p className="text-sm text-[#6B6359] dark:text-[#9B9287] mt-1">
                        {sp.subtitle}
                      </p>
                    )}
                  </div>

                  {sp.noteOnly ? (
                    <div className="mt-6 py-8 px-6 border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/55 dark:bg-[#161412]">
                      <p className="font-display text-2xl italic text-[#1C1917] dark:text-[#E6DFD5]">
                        “{sp.noteOnly}”
                      </p>
                      <p className="text-xs text-[#6B6359] dark:text-[#9B9287] mt-2">
                        Official Fire Phase tactical guidance — Yaur/Naur (Angmar)
                      </p>
                    </div>
                  ) : (
                    <>
                      <RoleStrategyLedger roles={sp.roles} selectedRole={selectedRole} />
                      <MechanicsLedger
                        title={`${sp.name} — Fight Mechanics`}
                        mechanics={sp.mechanics}
                        selectedRole={selectedRole}
                        reviewedIds={reviewedIds}
                        onToggleReviewed={onToggleReviewed}
                      />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SIDEBOSSES COLLECTION VIEW */}
        {encounter.sidebosses && (
          <div className="mt-8 space-y-12">
            {encounter.sidebosses.map((sb) => (
              <section
                key={sb.id}
                className="pt-8 border-t border-[#DDD5C7] dark:border-[#2B2622] first:border-t-0 first:pt-0"
              >
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs text-[#6B6359] dark:text-[#9B9287]">
                  <span className="font-mono-tabular font-semibold text-[#8C5A1B] dark:text-[#C89B54]">
                    {sb.code}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F0EAE1] mt-1">
                  {sb.name}
                </h3>

                {sb.summary && (
                  <p className="text-[15px] leading-relaxed text-[#2F2A26] dark:text-[#D8D0C5] mt-2.5 max-w-prose">
                    {sb.summary}
                  </p>
                )}

                {sb.noteOnly ? (
                  <div className="mt-5 py-7 px-6 border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/55 dark:bg-[#161412]">
                    <p className="font-display text-2xl italic text-[#1C1917] dark:text-[#E6DFD5]">
                      “{sb.noteOnly}”
                    </p>
                    <p className="text-xs text-[#6B6359] dark:text-[#9B9287] mt-2">
                      Official Gamnagol briefing — Yaur/Naur (Angmar)
                    </p>
                  </div>
                ) : (
                  <MechanicsLedger
                    title={`${sb.name} — Fight Mechanics`}
                    mechanics={sb.mechanics}
                    selectedRole={selectedRole}
                    reviewedIds={reviewedIds}
                    onToggleReviewed={onToggleReviewed}
                  />
                )}
              </section>
            ))}
          </div>
        )}

        {/* STANDARD PHASED BOSSES (Boss 2, 3, 4) */}
        {encounter.phases && encounter.phases.length > 0 && (
          <section className="mt-8" aria-label="Encounter phase overview">
            <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#DDD5C7] dark:border-[#2B2622]">
              <h3 className="font-display text-lg font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
                Phase Overview
              </h3>
              <span className="text-xs text-[#6B6359] dark:text-[#9B9287]">
                Read in sequence
              </span>
            </div>

            <div className="divide-y divide-[#E4DDD0] dark:divide-[#24201C]">
              {encounter.phases.map((phase) => (
                <div key={phase.id} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-semibold text-[#1C1917] dark:text-[#F0EAE1]">
                      {phase.title}
                    </h4>
                    {phase.threshold && (
                      <span className="font-mono-tabular text-xs font-medium text-[#8C5A1B] dark:text-[#C89B54]">
                        {phase.threshold}
                      </span>
                    )}
                  </div>
                  <p className="text-[15px] leading-relaxed text-[#3A342E] dark:text-[#CFC6BA] mt-2 max-w-prose">
                    {phase.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Add Kill Priority Ladder (Boss 2 & Boss 4) */}
        {encounter.addPriority && encounter.addPriority.length > 0 && (
          <section className="mt-8 border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/55 dark:bg-[#161412] p-5">
            <div className="text-xs font-semibold text-[#8C5A1B] dark:text-[#C89B54]">
              Add Kill Priority Order
            </div>
            <ol className="flex flex-wrap items-center gap-y-2 gap-x-2 mt-2.5 text-sm font-medium text-[#1C1917] dark:text-[#F0EAE1]">
              {encounter.addPriority.map((add, idx) => (
                <li key={add} className="inline-flex items-center gap-2">
                  <span className="font-mono-tabular text-xs text-[#6B6359] dark:text-[#9B9287]">
                    {idx + 1}.
                  </span>
                  <span>{add}</span>
                  {idx < encounter.addPriority!.length - 1 && (
                    <ChevronRight
                      className="w-3.5 h-3.5 text-[#9A8E7E] dark:text-[#5B534B]"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}

        {encounter.roles && (
          <RoleStrategyLedger roles={encounter.roles} selectedRole={selectedRole} />
        )}

        {encounter.mechanics && (
          <MechanicsLedger
            mechanics={encounter.mechanics}
            selectedRole={selectedRole}
            reviewedIds={reviewedIds}
            onToggleReviewed={onToggleReviewed}
          />
        )}

      </div>

      {/* Right Margin Rail (4 cols, sticky on desktop) */}
      <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
        {/* Encounter-specific Tactical Diagram */}
        {encounter.id === 'boss-1' && <Boss1Diagram activeSubPhase={boss1Tab} />}
        {encounter.id === 'boss-2' && (
          <>
            <Boss2Diagram />
            <BeetleSpawnTimer />
          </>
        )}
        {encounter.id === 'boss-3' && (
          <>
            <Boss3Diagram />
            <RukhorStackWidget />
          </>
        )}
        {encounter.id === 'boss-4' && (
          <>
            <Boss4Diagram />
            <ShelobToolsWidget />
          </>
        )}

        {encounter.id === 'sidebosses' && (
          <div className="border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/60 dark:bg-[#161412] p-5">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#DDD5C7] dark:border-[#2B2622]">
              <span className="font-display text-sm font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
                Sideboss Quick Rules
              </span>
              <span className="font-mono-tabular text-xs text-[#6B6359] dark:text-[#9B9287]">
                B1 · B2 · B3
              </span>
            </div>
            <dl className="divide-y divide-[#DDD5C7] dark:divide-[#2B2622] mt-2 text-xs">
              <div className="py-3">
                <dt className="font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
                  Gragarag (B1)
                </dt>
                <dd className="text-[#6B6359] dark:text-[#9B9287] mt-1">
                  Never pot Poison. Kill Giant Web every 45s or wipe on T3+.
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
                  Guruthang (B2)
                </dt>
                <dd className="text-[#6B6359] dark:text-[#9B9287] mt-1">
                  Kite to avoid 100% evade / -100% tactical melee stack. Re-taunt threat drops.
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
                  Gamnagol (B3)
                </dt>
                <dd className="text-[#6B6359] dark:text-[#9B9287] mt-1 italic">
                  “Figure it out”
                </dd>
              </div>
            </dl>
          </div>
        )}

        {/* Voice-Comms Raid Callouts */}
        <div className="border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/45 dark:bg-[#141210] p-5">
          <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#DDD5C7] dark:border-[#2B2622]">
            <h3 className="font-display text-sm font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
              Raid Leader Callouts
            </h3>
            <span className="font-mono-tabular text-xs text-[#6B6359] dark:text-[#9B9287]">
              {encounter.calloutList.length} cues
            </span>
          </div>

          <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#3A342E] dark:text-[#C5BCB0]">
            {encounter.calloutList.map((cue, idx) => (
              <li key={idx} className="grid grid-cols-[20px_1fr] gap-2">
                <span className="font-mono-tabular font-semibold text-[#8C5A1B] dark:text-[#C89B54]">
                  {(idx + 1).toString().padStart(2, '0')}
                </span>
                <span>{cue}</span>
              </li>
            ))}
          </ol>
        </div>
      </aside>
    </div>
  );
};

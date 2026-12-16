import React from 'react';
import { EncounterId } from '../data/remmorchantData';

interface RaidRouteMapProps {
  activeEncounter: EncounterId;
  onSelectEncounter: (id: EncounterId) => void;
  reviewedCounts: Record<EncounterId, { done: number; total: number }>;
}

const ROUTE_NODES: {
  id: EncounterId;
  num: string;
  name: string;
  sub: string;
  x: number;
  y: number;
}[] = [
  { id: 'boss-1', num: '01', name: 'Bratha Tasakh', sub: '52M × 2 (T5)', x: 64, y: 52 },
  { id: 'sidebosses', num: '02', name: 'Sidebosses', sub: 'Gragarag · Guruthang · Gamnagol', x: 205, y: 112 },
  { id: 'boss-2', num: '03', name: 'Thossulun', sub: 'Daughter 10% · Beetles 1:15', x: 96, y: 184 },
  { id: 'boss-3', num: '04', name: 'Rûkhor', sub: 'Zabo · Ooze Sync · 36%', x: 224, y: 248 },
  { id: 'boss-4', num: '05', name: 'Shelob', sub: 'Torches · Bottle · 120 Corr.', x: 140, y: 320 },
];

export const RaidRouteMap: React.FC<RaidRouteMapProps> = ({
  activeEncounter,
  onSelectEncounter,
  reviewedCounts,
}) => {
  return (
    <div className="h-full flex flex-col justify-between border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/70 dark:bg-[#161412] p-6">
      <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#DDD5C7] dark:border-[#2B2622]">
        <span className="font-display text-sm font-semibold tracking-wider text-[#1C1917] dark:text-[#E6DFD5]">
          Descent Through Remmorchant
        </span>
        <span className="font-mono-tabular text-xs text-[#6B6359] dark:text-[#9B9287]">
          5 Chapters
        </span>
      </div>

      <div className="my-4 relative">
        <svg
          viewBox="0 0 380 364"
          className="w-full h-auto"
          role="img"
          aria-label="Interactive encounter progression map of Remmorchant"
        >
          {/* Subtle cartographic radial web lines */}
          <g className="stroke-[#D5CCBC] dark:stroke-[#26221E]" strokeWidth="0.75" fill="none">
            <circle cx="140" cy="320" r="85" strokeDasharray="3 5" />
            <circle cx="140" cy="320" r="165" strokeDasharray="3 6" />
            <circle cx="140" cy="320" r="245" strokeDasharray="2 7" />
          </g>

          {/* Connecting path */}
          <path
            d="M 64 52 C 110 86, 160 88, 205 112 C 175 152, 130 156, 96 184 C 144 218, 185 216, 224 248 C 204 286, 168 294, 140 320"
            fill="none"
            className="stroke-[#B79B6B]/65 dark:stroke-[#C89B54]/45"
            strokeWidth="1.75"
            strokeDasharray="4 4"
          />

          {ROUTE_NODES.map((node) => {
            const isActive = activeEncounter === node.id;
            const counts = reviewedCounts[node.id];
            const labelOnLeft = node.x > 180;
            const textX = labelOnLeft ? node.x - 22 : node.x + 22;
            const anchor = labelOnLeft ? 'end' : 'start';

            return (
              <g
                key={node.id}
                onClick={() => onSelectEncounter(node.id)}
                className="cursor-pointer group"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectEncounter(node.id);
                  }
                }}
              >
                {/* Outer focus/active ring */}
                {isActive && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="17"
                    fill="none"
                    className="stroke-[#8C5A1B] dark:stroke-[#C89B54]"
                    strokeWidth="1.5"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="12"
                  className={
                    isActive
                      ? 'fill-[#8C5A1B] dark:fill-[#C89B54]'
                      : 'fill-[#F7F4EE] dark:fill-[#1F1C19] stroke-[#9A8E7E] dark:stroke-[#4A423A] group-hover:stroke-[#8C5A1B] dark:group-hover:stroke-[#C89B54] transition-colors'
                  }
                  strokeWidth="1.5"
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  className={`font-mono-tabular text-[10px] font-semibold select-none ${
                    isActive
                      ? 'fill-[#F7F4EE] dark:fill-[#0F0E0D]'
                      : 'fill-[#1C1917] dark:fill-[#E6DFD5]'
                  }`}
                >
                  {node.num}
                </text>

                <text
                  x={textX}
                  y={node.y - 3}
                  textAnchor={anchor}
                  className={`font-display text-[13px] font-semibold select-none transition-colors ${
                    isActive
                      ? 'fill-[#8C5A1B] dark:fill-[#C89B54]'
                      : 'fill-[#1C1917] dark:fill-[#E6DFD5] group-hover:fill-[#8C5A1B] dark:group-hover:fill-[#C89B54]'
                  }`}
                >
                  {node.name}
                </text>
                <text
                  x={textX}
                  y={node.y + 12}
                  textAnchor={anchor}
                  className="text-[10px] fill-[#6B6359] dark:fill-[#9B9287] select-none"
                >
                  {node.sub}
                  {counts && counts.total > 0
                    ? ` · ${counts.done}/${counts.total}`
                    : ''}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="text-xs text-[#6B6359] dark:text-[#9B9287] pt-3 border-t border-[#DDD5C7] dark:border-[#2B2622]">
        Select any chapter node to inspect phases, role duties, and arena diagrams.
      </p>
    </div>
  );
};

export const Boss1Diagram: React.FC<{ activeSubPhase: string }> = ({
  activeSubPhase,
}) => {
  const showAcid = activeSubPhase === 'acid' || activeSubPhase === 'all';

  return (
    <figure className="border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/60 dark:bg-[#161412] p-5">
      <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#DDD5C7] dark:border-[#2B2622]">
        <span className="font-display text-sm font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
          {showAcid ? 'Acid Phase — Fight Path' : 'Lightning Phase — 10m Spread'}
        </span>
        <span className="font-mono-tabular text-[11px] text-[#6B6359] dark:text-[#9B9287]">
          Fig. 1{showAcid ? 'B' : 'A'}
        </span>
      </div>

      {showAcid ? (
        <svg
          viewBox="0 0 320 230"
          className="w-full h-auto my-4"
          role="img"
          aria-label="Bratha Tasakh Acid Phase Fight Path kiting diagram"
        >
          {/* Arena Boundary */}
          <ellipse
            cx="160"
            cy="115"
            rx="140"
            ry="94"
            fill="none"
            className="stroke-[#C9BFA9] dark:stroke-[#38312B]"
            strokeWidth="1.5"
          />

          {/* Tank Outer Kite Path */}
          <ellipse
            cx="160"
            cy="115"
            rx="112"
            ry="70"
            fill="none"
            className="stroke-[#8C5A1B] dark:stroke-[#C89B54]"
            strokeWidth="1.75"
            strokeDasharray="6 4"
          />
          {/* Arrow head on kite loop */}
          <polygon
            points="166,45 156,40 158,50"
            className="fill-[#8C5A1B] dark:fill-[#C89B54]"
          />

          {/* Dripping Ichor Pools behind tank */}
          <g className="fill-[#5E7C44]/35 dark:fill-[#7E9F62]/30 stroke-[#5E7C44] dark:stroke-[#7E9F62]" strokeWidth="1">
            <circle cx="84" cy="70" r="12" />
            <circle cx="62" cy="96" r="10" />
            <circle cx="58" cy="128" r="9" />
          </g>

          {/* Raid Center Stack */}
          <circle
            cx="154"
            cy="122"
            r="24"
            className="fill-[#1C1917]/8 dark:fill-[#E6DFD5]/8 stroke-[#6B6359] dark:stroke-[#9B9287]"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <text
            x="154"
            y="119"
            textAnchor="middle"
            className="text-[10px] font-semibold fill-[#1C1917] dark:fill-[#E6DFD5]"
          >
            RAID
          </text>
          <text
            x="154"
            y="131"
            textAnchor="middle"
            className="text-[9px] fill-[#6B6359] dark:fill-[#9B9287]"
          >
            Clean Center
          </text>

          {/* Boss + Tank marker */}
          <circle cx="136" cy="48" r="8" className="fill-[#8C5A1B] dark:fill-[#C89B54]" />
          <text
            x="136"
            y="32"
            textAnchor="middle"
            className="text-[10px] font-semibold fill-[#8C5A1B] dark:fill-[#C89B54]"
          >
            Tank Kiting Boss (Swap T10)
          </text>

          {/* Fixated Ungol Brood-mother outer lane */}
          <path
            d="M 248 168 C 280 142, 286 92, 248 68"
            fill="none"
            className="stroke-[#B24036] dark:stroke-[#D96B60]"
            strokeWidth="1.75"
          />
          <circle cx="268" cy="122" r="7" className="fill-[#B24036] dark:fill-[#D96B60]" />
          <text
            x="248"
            y="188"
            textAnchor="middle"
            className="text-[9.5px] font-semibold fill-[#B24036] dark:fill-[#D96B60]"
          >
            Fixated Kite (Instakill)
          </text>
          <text
            x="248"
            y="200"
            textAnchor="middle"
            className="text-[8.5px] fill-[#6B6359] dark:fill-[#9B9287]"
          >
            Yellow slows · Keep acid out
          </text>

          {/* Dripping Ichor Label */}
          <text
            x="70"
            y="156"
            textAnchor="middle"
            className="text-[9px] font-medium fill-[#4E6B36] dark:fill-[#8FB570]"
          >
            Dripping Ichor
          </text>
          <text
            x="70"
            y="167"
            textAnchor="middle"
            className="text-[8.5px] fill-[#6B6359] dark:fill-[#9B9287]"
          >
            Melee avoid pools
          </text>
        </svg>
      ) : (
        <svg
          viewBox="0 0 320 220"
          className="w-full h-auto my-4"
          role="img"
          aria-label="Bratha Tasakh Lightning Phase 10m separation diagram"
        >
          <ellipse
            cx="160"
            cy="110"
            rx="136"
            ry="88"
            fill="none"
            className="stroke-[#C9BFA9] dark:stroke-[#38312B]"
            strokeWidth="1.5"
          />

          {/* Boss Center */}
          <circle cx="130" cy="110" r="14" className="fill-[#8C5A1B] dark:fill-[#C89B54]" />
          <text
            x="130"
            y="113"
            textAnchor="middle"
            className="text-[9px] font-bold fill-[#F7F4EE] dark:fill-[#0F0E0D]"
          >
            BOSS
          </text>

          {/* Tank Swap */}
          <circle
            cx="82"
            cy="110"
            r="9"
            className="fill-[#EFEAE1] dark:fill-[#1F1C19] stroke-[#8C5A1B] dark:stroke-[#C89B54]"
            strokeWidth="1.5"
          />
          <text
            x="82"
            y="134"
            textAnchor="middle"
            className="text-[9px] fill-[#1C1917] dark:fill-[#E6DFD5]"
          >
            Tank Swap
          </text>

          {/* Raid Stack for Arcing Lightning */}
          <circle
            cx="176"
            cy="110"
            r="22"
            className="fill-[#8C5A1B]/12 dark:fill-[#C89B54]/12 stroke-[#8C5A1B] dark:stroke-[#C89B54]"
            strokeWidth="1.2"
          />
          <text
            x="176"
            y="108"
            textAnchor="middle"
            className="text-[9px] font-semibold fill-[#1C1917] dark:fill-[#E6DFD5]"
          >
            Group
          </text>
          <text
            x="176"
            y="120"
            textAnchor="middle"
            className="text-[8px] fill-[#6B6359] dark:fill-[#9B9287]"
          >
            Distribute
          </text>

          {/* 10m Separate Player */}
          <circle
            cx="248"
            cy="88"
            r="30"
            fill="none"
            className="stroke-[#B24036] dark:stroke-[#D96B60]"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <circle cx="248" cy="88" r="6" className="fill-[#B24036] dark:fill-[#D96B60]" />
          <text
            x="248"
            y="132"
            textAnchor="middle"
            className="text-[9.5px] font-semibold fill-[#B24036] dark:fill-[#D96B60]"
          >
            Separate 10m
          </text>
        </svg>
      )}

      <figcaption className="text-xs text-[#6B6359] dark:text-[#9B9287] leading-relaxed">
        {showAcid
          ? 'Keep Bratha Tasakh moving along the outer arc to limit Clinging Acid stacks. Fixated target kites Ungol Brood-mother wide with Yellow slows so acid pools stay outside the raid.'
          : 'Call out Arcing Lightning distributed hits on buff bar for healer focus. Targeted spread player moves 10m clear of the group.'}
      </figcaption>
    </figure>
  );
};

export const Boss2Diagram: React.FC = () => {
  return (
    <figure className="border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/60 dark:bg-[#161412] p-5">
      <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#DDD5C7] dark:border-[#2B2622]">
        <span className="font-display text-sm font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
          Thossulun Arena & Daughter Pull
        </span>
        <span className="font-mono-tabular text-[11px] text-[#6B6359] dark:text-[#9B9287]">
          Fig. 2
        </span>
      </div>

      <svg
        viewBox="0 0 320 236"
        className="w-full h-auto my-4"
        role="img"
        aria-label="Thossulun arena positioning showing 10m pheromones zone, daughter 10% pull, and backs-to-wall knockback safety"
      >
        {/* Wall / Knockback Backstop */}
        <path
          d="M 24 206 L 296 206"
          className="stroke-[#1C1917] dark:stroke-[#9B9287]"
          strokeWidth="3"
        />
        <text
          x="160"
          y="222"
          textAnchor="middle"
          className="text-[9.5px] font-semibold fill-[#1C1917] dark:fill-[#E6DFD5]"
        >
          PHASE 3: BACKS TO WALL (KNOCKBACK)
        </text>

        {/* Thossulun Start + 10m Pheromones ring */}
        <circle
          cx="116"
          cy="86"
          r="52"
          className="fill-[#8C5A1B]/10 dark:fill-[#C89B54]/10 stroke-[#8C5A1B]/70 dark:stroke-[#C89B54]/60"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        {/* Frontal Cleave Cone */}
        <path
          d="M 116 86 L 62 42 A 64 64 0 0 0 54 114 Z"
          className="fill-[#B24036]/20 dark:fill-[#D96B60]/20"
        />
        <circle cx="116" cy="86" r="16" className="fill-[#8C5A1B] dark:fill-[#C89B54]" />
        <text
          x="116"
          y="89"
          textAnchor="middle"
          className="text-[8.5px] font-bold fill-[#F7F4EE] dark:fill-[#0F0E0D]"
        >
          THOS
        </text>
        <text
          x="116"
          y="26"
          textAnchor="middle"
          className="text-[9px] font-medium fill-[#8C5A1B] dark:fill-[#C89B54]"
        >
          10m Pheromones Aura
        </text>

        {/* Blue Tank Spit */}
        <circle
          cx="76"
          cy="86"
          r="10"
          className="fill-[#3B6D96]/35 stroke-[#3B6D96] dark:fill-[#5A9BD4]/30 dark:stroke-[#5A9BD4]"
          strokeWidth="1.25"
        />
        <text
          x="44"
          y="132"
          textAnchor="middle"
          className="text-[8.5px] fill-[#3B6D96] dark:fill-[#7CB4E8]"
        >
          Tank Blue Spit
        </text>

        {/* Daughter Miniboss Burn Zone -> Pull arrow at 10% */}
        <circle
          cx="248"
          cy="112"
          r="13"
          className="fill-[#EFEAE1] dark:fill-[#1F1C19] stroke-[#B24036] dark:stroke-[#D96B60]"
          strokeWidth="1.75"
        />
        <text
          x="248"
          y="115"
          textAnchor="middle"
          className="text-[8px] font-bold fill-[#B24036] dark:fill-[#D96B60]"
        >
          ADD
        </text>
        <text
          x="248"
          y="90"
          textAnchor="middle"
          className="text-[9.5px] font-semibold fill-[#1C1917] dark:fill-[#E6DFD5]"
        >
          Daughter (Burn to 10%)
        </text>

        {/* Pull-in Vector */}
        <path
          d="M 232 108 Q 186 98, 146 92"
          fill="none"
          className="stroke-[#1C1917] dark:stroke-[#E6DFD5]"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <polygon
          points="141,91 150,87 149,96"
          className="fill-[#1C1917] dark:fill-[#E6DFD5]"
        />
        <text
          x="192"
          y="128"
          textAnchor="middle"
          className="text-[8.5px] fill-[#6B6359] dark:fill-[#9B9287]"
        >
          Kill beside Thos
        </text>
        <text
          x="192"
          y="139"
          textAnchor="middle"
          className="text-[8.5px] fill-[#6B6359] dark:fill-[#9B9287]"
        >
          to strip buff
        </text>

        {/* Raid Rear Position */}
        <rect
          x="122"
          y="174"
          width="76"
          height="22"
          rx="2"
          className="fill-[#1C1917]/8 dark:fill-[#E6DFD5]/10 stroke-[#6B6359] dark:stroke-[#9B9287]"
          strokeWidth="1"
        />
        <text
          x="160"
          y="188"
          textAnchor="middle"
          className="text-[9px] font-semibold fill-[#1C1917] dark:fill-[#E6DFD5]"
        >
          RAID (NO FRONT)
        </text>
      </svg>

      <figcaption className="text-xs text-[#6B6359] dark:text-[#9B9287] leading-relaxed">
        Keep daughters away from Thossulun until 10% morale, then finish beside her to trigger the DPS window to 50%. Tank stands inside blue spit; raid stays out of frontal cleaves with backs to the wall in Phase 3.
      </figcaption>
    </figure>
  );
};

export const Boss3Diagram: React.FC = () => {
  return (
    <figure className="border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/60 dark:bg-[#161412] p-5">
      <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#DDD5C7] dark:border-[#2B2622]">
        <span className="font-display text-sm font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
          Necrotic Ooze Refresh Cycle
        </span>
        <span className="font-mono-tabular text-[11px] text-[#6B6359] dark:text-[#9B9287]">
          Fig. 3
        </span>
      </div>

      <svg
        viewBox="0 0 320 212"
        className="w-full h-auto my-4"
        role="img"
        aria-label="Rukhor Necrotic Ooze step-out and step-in debuff refresh diagram"
      >
        {/* Still Cocoon -> Puddle */}
        <circle
          cx="112"
          cy="104"
          r="46"
          className="fill-[#5E7C44]/25 dark:fill-[#7E9F62]/25 stroke-[#4E6B36] dark:stroke-[#7E9F62]"
          strokeWidth="1.5"
        />
        <text
          x="112"
          y="100"
          textAnchor="middle"
          className="text-[10px] font-semibold fill-[#395224] dark:fill-[#A7CC88]"
        >
          Necrotic Ooze
        </text>
        <text
          x="112"
          y="113"
          textAnchor="middle"
          className="text-[8.5px] fill-[#4E6B36] dark:fill-[#8FB570]"
        >
          (From Still Cocoon)
        </text>

        {/* Step OUT arrow */}
        <path
          d="M 154 88 C 194 64, 224 64, 246 86"
          fill="none"
          className="stroke-[#8C5A1B] dark:stroke-[#C89B54]"
          strokeWidth="1.75"
        />
        <polygon
          points="250,90 241,87 247,80"
          className="fill-[#8C5A1B] dark:fill-[#C89B54]"
        />
        <text
          x="206"
          y="60"
          textAnchor="middle"
          className="text-[9.5px] font-semibold fill-[#8C5A1B] dark:fill-[#C89B54]"
        >
          1. Step OUT
        </text>

        {/* Step BACK IN arrow */}
        <path
          d="M 246 122 C 224 146, 194 146, 156 122"
          fill="none"
          className="stroke-[#4E6B36] dark:stroke-[#7E9F62]"
          strokeWidth="1.75"
        />
        <polygon
          points="151,119 160,119 156,127"
          className="fill-[#4E6B36] dark:fill-[#7E9F62]"
        />
        <text
          x="206"
          y="157"
          textAnchor="middle"
          className="text-[9.5px] font-semibold fill-[#4E6B36] dark:fill-[#8FB570]"
        >
          2. Step BACK IN (Sync)
        </text>

        {/* Outside Staging Point */}
        <circle
          cx="260"
          cy="104"
          r="16"
          className="fill-[#EFEAE1] dark:fill-[#1F1C19] stroke-[#6B6359] dark:stroke-[#9B9287]"
          strokeWidth="1.25"
        />
        <text
          x="260"
          y="107"
          textAnchor="middle"
          className="text-[8.5px] font-semibold fill-[#1C1917] dark:fill-[#E6DFD5]"
        >
          RAID
        </text>

        {/* Bottom warning note */}
        <line
          x1="20"
          y1="178"
          x2="300"
          y2="178"
          className="stroke-[#DDD5C7] dark:stroke-[#2B2622]"
          strokeWidth="1"
        />
        <text
          x="160"
          y="196"
          textAnchor="middle"
          className="text-[9px] font-semibold fill-[#B24036] dark:fill-[#D96B60]"
        >
          Standing still will NOT refresh · 1 missed player heals Rûkhor
        </text>
      </svg>

      <figcaption className="text-xs text-[#6B6359] dark:text-[#9B9287] leading-relaxed">
        After destroying all wriggling cocoons, pop a still cocoon and step out then back in together before Drain Life finishes. Wait for Blood Surge at ~36% before pushing the final 33% cocoon pop.
      </figcaption>
    </figure>
  );
};

export const Boss4Diagram: React.FC = () => {
  return (
    <figure className="border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/60 dark:bg-[#161412] p-5">
      <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#DDD5C7] dark:border-[#2B2622]">
        <span className="font-display text-sm font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
          Phase 2 Ceiling — “Stand Here” Map
        </span>
        <span className="font-mono-tabular text-[11px] text-[#6B6359] dark:text-[#9B9287]">
          Fig. 4
        </span>
      </div>

      <svg
        viewBox="0 0 320 242"
        className="w-full h-auto my-4"
        role="img"
        aria-label="Shelob arena diagram showing Stand Here raid stack, 4 torch positions, Light Bottle pickup, and Instakill belly zone"
      >
        {/* Cavern Arena */}
        <path
          d="M 48 34 Q 160 12, 272 34 Q 304 122, 272 206 Q 160 228, 48 206 Q 16 122, 48 34 Z"
          fill="none"
          className="stroke-[#C9BFA9] dark:stroke-[#38312B]"
          strokeWidth="1.5"
        />

        {/* 4 Arena Torches */}
        {[
          { x: 56, y: 52, label: 'T1' },
          { x: 264, y: 52, label: 'T2' },
          { x: 56, y: 190, label: 'T3' },
          { x: 264, y: 190, label: 'T4' },
        ].map((t) => (
          <g key={t.label}>
            <circle
              cx={t.x}
              cy={t.y}
              r="10"
              className="fill-[#8C5A1B]/20 dark:fill-[#C89B54]/20 stroke-[#8C5A1B] dark:stroke-[#C89B54]"
              strokeWidth="1.25"
            />
            <text
              x={t.x}
              y={t.y + 3}
              textAnchor="middle"
              className="font-mono-tabular text-[8.5px] font-semibold fill-[#8C5A1B] dark:fill-[#C89B54]"
            >
              {t.label}
            </text>
          </g>
        ))}

        {/* Shelob + Instakill Belly Zone */}
        <circle
          cx="160"
          cy="78"
          r="28"
          className="fill-[#B24036]/18 dark:fill-[#D96B60]/18 stroke-[#B24036] dark:stroke-[#D96B60]"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
        <text
          x="160"
          y="75"
          textAnchor="middle"
          className="text-[9px] font-bold fill-[#B24036] dark:fill-[#D96B60]"
        >
          SHELOB
        </text>
        <text
          x="160"
          y="87"
          textAnchor="middle"
          className="text-[7.5px] fill-[#B24036] dark:fill-[#D96B60]"
        >
          Belly = Instakill
        </text>

        {/* Dual Tank Frontal Stack */}
        <rect
          x="126"
          y="30"
          width="68"
          height="16"
          rx="2"
          className="fill-[#EFEAE1] dark:fill-[#1F1C19] stroke-[#8C5A1B] dark:stroke-[#C89B54]"
          strokeWidth="1"
        />
        <text
          x="160"
          y="41"
          textAnchor="middle"
          className="text-[8px] font-semibold fill-[#1C1917] dark:fill-[#E6DFD5]"
        >
          MT + OT Stack
        </text>

        {/* STAND HERE Group Spot */}
        <circle
          cx="160"
          cy="158"
          r="26"
          className="fill-[#5E7C44]/22 dark:fill-[#7E9F62]/22 stroke-[#4E6B36] dark:stroke-[#8FB570]"
          strokeWidth="2"
        />
        <text
          x="160"
          y="155"
          textAnchor="middle"
          className="text-[9.5px] font-bold fill-[#2E441C] dark:fill-[#B7DC99]"
        >
          STAND HERE
        </text>
        <text
          x="160"
          y="167"
          textAnchor="middle"
          className="text-[8px] fill-[#4E6B36] dark:fill-[#8FB570]"
        >
          Group · Corral Adds
        </text>

        {/* Light Bottle Marker */}
        <circle
          cx="230"
          cy="132"
          r="9"
          className="fill-[#C89B54] dark:fill-[#E3BE7B]"
        />
        <text
          x="230"
          y="117"
          textAnchor="middle"
          className="text-[8.5px] font-semibold fill-[#8C5A1B] dark:fill-[#E3BE7B]"
        >
          Light Bottle
        </text>

        {/* Hail of Webs walk-out indicator */}
        <path
          d="M 134 158 L 88 158"
          className="stroke-[#6B6359] dark:stroke-[#9B9287]"
          strokeWidth="1.25"
          strokeDasharray="3 2"
        />
        <text
          x="90"
          y="148"
          textAnchor="middle"
          className="text-[8px] fill-[#6B6359] dark:fill-[#9B9287]"
        >
          Hail of Webs:
        </text>
        <text
          x="90"
          y="170"
          textAnchor="middle"
          className="text-[8px] fill-[#6B6359] dark:fill-[#9B9287]"
        >
          Walk Out &amp; Pot
        </text>
      </svg>

      <figcaption className="text-xs text-[#6B6359] dark:text-[#9B9287] leading-relaxed">
        During Phase 2 (95%, 66%, 33%), stack tightly at the Stand Here point to bait ceiling acid puddles cleanly, corral adds for Torch bearers (T1–T4) to burn corpses, and pop the Light Bottle immediately in Phase 3.
      </figcaption>
    </figure>
  );
};

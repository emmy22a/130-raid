export type RoleKey =
  | 'all'
  | 'tank'
  | 'yellow'
  | 'dpsSupport'
  | 'heals'
  | 'dps';

export type EncounterId =
  | 'boss-1'
  | 'sidebosses'
  | 'boss-2'
  | 'boss-3'
  | 'boss-4';

export type MechanicSeverity =
  | 'wipe-risk'
  | 'tank-swap'
  | 'interrupt'
  | 'cleanse'
  | 'positioning'
  | 'add-priority'
  | 'burn-window';

export interface RoleDuty {
  role: Exclude<RoleKey, 'all'>;
  label: string;
  guidance: string;
}

export interface FightMechanic {
  id: string;
  name: string;
  severity: MechanicSeverity;
  severityLabel: string;
  timingOrTier?: string;
  rolesAffected?: Exclude<RoleKey, 'all'>[];
  description: string;
  quote?: string;
}

export interface PhaseOverview {
  id: string;
  title: string;
  threshold?: string;
  summary: string;
}

export interface SubPhaseSection {
  id: string;
  name: string;
  subtitle?: string;
  noteOnly?: string;
  hasFightPath?: boolean;
  roles: RoleDuty[];
  mechanics: FightMechanic[];
}

export interface SidebossEntry {
  id: string;
  code: string;
  name: string;
  summary?: string;
  noteOnly?: string;
  mechanics: FightMechanic[];
}

export interface BossEncounter {
  id: EncounterId;
  index: string;
  shortNav: string;
  title: string;
  epithet?: string;
  authorCredit?: string;
  metaLine: string[];
  moraleMarkers?: { percent: string; label: string }[];
  calloutList: string[];
  // For multi-subphase encounters (Boss 1)
  subPhases?: SubPhaseSection[];
  // For sidebosses collection
  sidebosses?: SidebossEntry[];
  // For standard phased bosses (Boss 2, 3, 4)
  phases?: PhaseOverview[];
  addPriority?: string[];
  roles?: RoleDuty[];
  mechanics?: FightMechanic[];
}

export const ROLE_OPTIONS: { key: RoleKey; label: string; shortLabel: string }[] = [
  { key: 'all', label: 'All Roles', shortLabel: 'All Roles' },
  { key: 'tank', label: 'Tank Strategy', shortLabel: 'Tank' },
  { key: 'yellow', label: 'Yellow Support', shortLabel: 'Yellow' },
  { key: 'dpsSupport', label: 'DPS Support', shortLabel: 'DPS Support' },
  { key: 'heals', label: 'Heals', shortLabel: 'Heals' },
  { key: 'dps', label: 'DPS', shortLabel: 'DPS' },
];

export const ENCOUNTERS: BossEncounter[] = [
  {
    id: 'boss-1',
    index: '01',
    shortNav: 'Boss 1',
    title: 'Bratha Tasakh',
    epithet: 'Lady of Many Venoms',
    metaLine: [
      'Two Phases, each with 52M morale on T5',
      'Lightning · Acid · Fire',
      'Dual Tank Swap Recommended',
    ],
    moraleMarkers: [
      { percent: '52M', label: 'Phase 1 Morale (T5)' },
      { percent: '52M', label: 'Phase 2 Morale (T5)' },
      { percent: 'T10', label: 'Acid Swap Ceiling' },
      { percent: '10m', label: 'Lightning Spread' },
    ],
    calloutList: [
      'Call out Arcing Lightning distributed hit immediately on buff bar',
      'Separate 10m from the group on lightning AoE spread',
      'Acid Phase: Swap tank around T10 Clinging Acid (only clears OoC)',
      'Slow Ungol Brood-mother and kite fixate away from the raid — instant kill on contact',
      'Melee DPS watch underfoot for tank Dripping Ichor pools',
    ],
    subPhases: [
      {
        id: 'lightning',
        name: 'Lightning Phase',
        subtitle: 'Static charge management, distributed hits, and 10m separation',
        roles: [
          {
            role: 'tank',
            label: 'Tank Strategy',
            guidance:
              'Kite or Face Tank. Swap to other tank if static charge hurts a lot.',
          },
          {
            role: 'yellow',
            label: 'Yellow Support',
            guidance: 'Keep debuffs on boss active. Prio enrage.',
          },
          {
            role: 'dpsSupport',
            label: 'DPS Support',
            guidance: 'Oathies on cooldown.',
          },
          {
            role: 'heals',
            label: 'Heals',
            guidance: 'Focus player with arcing lightning.',
          },
          {
            role: 'dps',
            label: 'DPS',
            guidance: 'Pewpew.',
          },
        ],
        mechanics: [
          {
            id: 'b1-static-charge',
            name: 'Static Charge',
            severity: 'tank-swap',
            severityLabel: 'Tank Swap',
            timingOrTier: 'Higher Tiers',
            rolesAffected: ['tank', 'heals'],
            description:
              'Only on tanks. Higher tiers may need to tank swap when static charge hurts a lot.',
          },
          {
            id: 'b1-arcing-lightning',
            name: 'Arcing Lightning',
            severity: 'wipe-risk',
            severityLabel: 'Distributed Hit',
            timingOrTier: 'Call Out',
            rolesAffected: ['heals', 'dps', 'yellow', 'dpsSupport'],
            description:
              'Distributed hit. Appears on the buff bar (and you are disabled?). Call it out so the raid stacks and healers focus the target.',
          },
          {
            id: 'b1-lightning-spread',
            name: '10m Separation',
            severity: 'positioning',
            severityLabel: 'Positioning',
            timingOrTier: '10m Radius',
            rolesAffected: ['dps', 'heals', 'yellow', 'dpsSupport'],
            description: 'Separate from the group. 10m Radius.',
          },
        ],
      },
      {
        id: 'acid',
        name: 'Acid Phase',
        subtitle: 'Perimeter kiting, Dripping Ichor awareness, and Ungol Brood-mother fixate',
        hasFightPath: true,
        roles: [
          {
            role: 'tank',
            label: 'Tank Strategy',
            guidance:
              'Kite. Swap to second tank if clinging acid hurts too much.',
          },
          {
            role: 'yellow',
            label: 'Yellow Support',
            guidance:
              'Keep Debuffs on boss active. Prio disable. Slow Ungol Brood-mother (the spider players with fixated kite).',
          },
          {
            role: 'dpsSupport',
            label: 'DPS Support',
            guidance: 'Oathies on Cooldown.',
          },
          {
            role: 'heals',
            label: 'Heals',
            guidance: 'Heal.',
          },
          {
            role: 'dps',
            label: 'DPS',
            guidance: 'Melee DPS need to be aware of dripping Ichor pools.',
          },
        ],
        mechanics: [
          {
            id: 'b1-clinging-acid',
            name: 'Clinging Acid',
            severity: 'tank-swap',
            severityLabel: 'Tank Swap',
            timingOrTier: 'Swap at T10',
            rolesAffected: ['tank', 'heals'],
            description:
              'Tiers up only on tanks. Higher tiers may need to tank swap at t10. Only removed OoC. Avoided mainly via kiting.',
          },
          {
            id: 'b1-dripping-ichor',
            name: 'Dripping Ichor Pools',
            severity: 'positioning',
            severityLabel: 'Ground Hazard',
            timingOrTier: '% Morale Hit',
            rolesAffected: ['tank', 'dps'],
            description:
              'Tanks MAY drop this. Will do instant % morale damage when entering a pool and a smaller tiering morale dot when remaining in one. Avoid running into this.',
          },
          {
            id: 'b1-ungol-fixate',
            name: 'Fixated — Ungol Brood-mother',
            severity: 'wipe-risk',
            severityLabel: 'Instant Kill',
            timingOrTier: 'See Fight Path',
            rolesAffected: ['yellow', 'dps', 'heals', 'tank'],
            description:
              'Reference the map. The spider will instantly kill you if it reaches you and will also drop pools of acid. Do not drop acid pools in the group. Unknown if we need to kill the spider or have tank pull into group.',
          },
        ],
      },
      {
        id: 'fire',
        name: 'Fire Phase',
        subtitle: 'Field note from Yaur/Naur',
        noteOnly: 'Figure it out smart guy',
        roles: [],
        mechanics: [],
      },
    ],
  },
  {
    id: 'sidebosses',
    index: '02',
    shortNav: 'Sidebosses',
    title: 'Sidebosses',
    epithet: 'Gragarag (B1) · Guruthang (B2) · Gamnagol (B3)',
    metaLine: [
      'Optional Wing Encounters',
      'Gragarag (B1) · Guruthang (B2) · Gamnagol (B3)',
    ],
    calloutList: [
      'Gragarag: Do NOT pot the poison — let puddles drop rather than spawning slows',
      'Gragarag: Switch immediately to the Giant Web every 45s or wipe on T3+',
      'Guruthang: Kite to prevent 100% evade / -100% tactical tier-up',
      'Guruthang: Watch threat drops and spread for random player AoE stun',
      'Gamnagol: Figure it out',
    ],
    sidebosses: [
      {
        id: 'gragarag',
        code: 'B1 Sideboss',
        name: 'Gragarag',
        summary:
          "DPS boss. DPS webs. Don't cleanse Poison, Don't stay in puddles if it hurts too much.",
        mechanics: [
          {
            id: 'sb-grag-poison',
            name: 'Do Not Pot Poison',
            severity: 'cleanse',
            severityLabel: 'Do Not Cleanse',
            rolesAffected: ['heals', 'dps', 'tank', 'yellow', 'dpsSupport'],
            description:
              'Do not pot this poison or it will drop a slowing puddle.',
          },
          {
            id: 'sb-grag-puddles',
            name: 'Uncured Poison Puddles',
            severity: 'positioning',
            severityLabel: 'Ground Hazard',
            rolesAffected: ['dps', 'heals', 'tank'],
            description:
              "Damaging puddles will spawn under people who do not cure the poison. These (apparently) don't do that much damage — move out if it hurts too much.",
          },
          {
            id: 'sb-grag-web',
            name: 'Giant Web Drop',
            severity: 'burn-window',
            severityLabel: 'Target Switch',
            timingOrTier: 'Every 45s (½ Morale?)',
            rolesAffected: ['dps', 'dpsSupport', 'yellow'],
            description:
              'Every 45 seconds (½ morale?) the boss will drop a giant web on the ground that must be DPSd.',
          },
          {
            id: 'sb-grag-fall',
            name: 'Web Failure / Falling Injuries',
            severity: 'wipe-risk',
            severityLabel: 'Wipe Risk',
            timingOrTier: 'T3+',
            rolesAffected: ['dps', 'heals'],
            description:
              'If you do not kill the aforementioned web you will receive major falling injuries or just wipe on T3+.',
          },
        ],
      },
      {
        id: 'guruthang',
        code: 'B2 Sideboss',
        name: 'Guruthang',
        summary: 'Kite to avoid stacking melee debuff, reclaim threat drops, and watch targeted stun.',
        mechanics: [
          {
            id: 'sb-guru-evade',
            name: 'Stacking Evade / -Tactical Debuff',
            severity: 'positioning',
            severityLabel: 'Kite Boss',
            timingOrTier: 'Up to 100% / -100%',
            rolesAffected: ['tank', 'dps'],
            description:
              'This is caused by a random melee skill the boss can use. Kite the boss to avoid it. This can tier up to 100% evade and -100% tactical.',
          },
          {
            id: 'sb-guru-threat',
            name: 'Threat Drop',
            severity: 'tank-swap',
            severityLabel: 'Re-Taunt',
            rolesAffected: ['tank'],
            description: 'Threat drop. Tank must taunt immediately to regain aggro.',
          },
          {
            id: 'sb-guru-stun',
            name: 'Targeted AoE Stun',
            severity: 'positioning',
            severityLabel: 'Spread',
            rolesAffected: ['dps', 'heals', 'yellow', 'dpsSupport'],
            description: 'Targets a random player. Stuns anyone around them.',
          },
        ],
      },
      {
        id: 'gamnagol',
        code: 'B3 Sideboss',
        name: 'Gamnagol',
        noteOnly: 'Figure it out',
        mechanics: [],
      },
    ],
  },
  {
    id: 'boss-2',
    index: '03',
    shortNav: 'Boss 2',
    title: 'Thossulun the Massive',
    epithet: 'Broodmother of the Deep',
    metaLine: [
      '3 Phases',
      'Daughter Kill Window to 50% Morale',
      'Volatile Beetles at 1:15 + Every 60s',
    ],
    moraleMarkers: [
      { percent: '10%', label: 'Pull Daughter to Thos' },
      { percent: '50%', label: 'Ideal Phase 1 Burn' },
      { percent: '1:15', label: 'First Volatile Beetle' },
      { percent: '10m', label: 'Pheromones Aura' },
    ],
    calloutList: [
      'Keep daughters and adds away from Thossulun until daughter hits 10% morale',
      'Kill daughter right beside Thossulun to strip her protection buff, then Oathies + Enrage',
      'CJ Blight Spitter induction immediately (T2+) or huge puddle spawns on green eye',
      'Call out Volatile Beetles at 1:15 and every 60s thereafter before detonation',
      'Phase 3: Tank where she starts, backs to wall for knockback, stay out of blue puddles',
    ],
    phases: [
      {
        id: 'b2-p1',
        title: 'Phase 1 — Daughter Burn & Vulnerability Window',
        threshold: '100% → 50%',
        summary:
          'Thossulun summons a miniboss (daughter), miniboss spawns adds and is burned to 10% morale. After which the miniboss is brought to Thossulun and killed. Thossulun is brought down to (ideally) 50% morale.',
      },
      {
        id: 'b2-p2',
        title: 'Phase 2 — Repeat Cycle (If Above 50%)',
        threshold: '> 50% Morale',
        summary: 'If Thossulun is not brought down to 50% morale, repeat Phase 1.',
      },
      {
        id: 'b2-p3',
        title: 'Phase 3 — Mobile Burn & Wall Positioning',
        threshold: '50% → 0%',
        summary:
          'Thossulun can move, but is tanked where she starts. Burn down boss and deal with adds as they appear. Do not enter blue puddles. Keep aware of spitters. Backs to wall because of knockback.',
      },
    ],
    addPriority: [
      'Parasitic Larvae',
      'Volatile Beetle',
      'Winged Grydberg',
      'Blight Spitters',
    ],
    roles: [
      {
        role: 'tank',
        label: 'Tank Strategy',
        guidance:
          'Single Tank or Second tank to pick up adds. Keep minibosses and adds away from Thos until miniboss is low. See mechanics (pheromones, frontal cleave, threat drops, stand in blue tank spit).',
      },
      {
        role: 'yellow',
        label: 'Yellow Support',
        guidance:
          'CJ Blight spitter, keep disables on adds and boss. Enrage boss when DPS phase starts.',
      },
      {
        role: 'dpsSupport',
        label: 'DPS Support',
        guidance: 'Oathies during DPS phase on main boss.',
      },
      {
        role: 'heals',
        label: 'Heals',
        guidance:
          'Cycle cooldowns with tank. Communicate when fates or bubble is down. Focus heals on those with stacked acid bleeds.',
      },
      {
        role: 'dps',
        label: 'DPS',
        guidance:
          'Burn minibosses down then focus adds when spawned. Add priority: Parasitic Larvae → Beetle → Winged Grydberg → Spitters.',
      },
    ],
    mechanics: [
      {
        id: 'b2-separation',
        name: 'Keep Adds & Daughters Separated',
        severity: 'positioning',
        severityLabel: 'Positioning',
        rolesAffected: ['tank', 'dps'],
        description:
          'Keep adds and minibosses away from Thossulun until DPS phase.',
      },
      {
        id: 'b2-protection-buff',
        name: "Thossulun's Protection Buff",
        severity: 'burn-window',
        severityLabel: 'Burn Trigger',
        rolesAffected: ['tank', 'dps', 'dpsSupport', 'yellow'],
        description:
          'Thossulun will have this buff. This is temporarily removed by killing one of her daughters (miniboss) next to her.',
      },
      {
        id: 'b2-threat-drop',
        name: 'Melee Threat Drop',
        severity: 'tank-swap',
        severityLabel: 'Re-Taunt',
        rolesAffected: ['tank'],
        description:
          "When in melee range (during DPS phase) Thossulun or the miniboss may drop the tank's threat and must be taunted.",
      },
      {
        id: 'b2-cleave',
        name: 'Frontal AoE Cleave',
        severity: 'positioning',
        severityLabel: 'Positioning',
        rolesAffected: ['tank', 'dps', 'heals', 'yellow', 'dpsSupport'],
        description:
          'Both bosses and minibosses have a frontal AoE cleave skill. Be sure you are not in front of the boss.',
      },
      {
        id: 'b2-parasites',
        name: 'Parasites Target',
        severity: 'add-priority',
        severityLabel: 'Add Spawn',
        timingOrTier: 'T3+',
        rolesAffected: ['dps', 'heals'],
        description:
          'Miniboss will target a random player. At the end of the effect, a parasitic larva will spawn (T3+).',
      },
      {
        id: 'b2-larvae',
        name: 'Parasitic Larvae',
        severity: 'add-priority',
        severityLabel: '1st Add Priority',
        timingOrTier: 'T3+',
        rolesAffected: ['dps', 'yellow'],
        description:
          'Spawned after parasites ends. Can apply spread infection to spawn more parasitic larva (T3+).',
      },
      {
        id: 'b2-grydberg',
        name: 'Winged Grydberg',
        severity: 'add-priority',
        severityLabel: 'Ignores Taunt',
        rolesAffected: ['dps', 'heals'],
        description:
          'High damage adds that apply a stacking bleed and ignore taunts.',
      },
      {
        id: 'b2-beetle',
        name: 'Volatile Beetle',
        severity: 'wipe-risk',
        severityLabel: 'Explosion Risk',
        timingOrTier: '1:15 + Every 60s',
        rolesAffected: ['dps', 'tank', 'yellow'],
        description:
          'Slowly builds stacks of volatility then explodes, dealing heavy damage to those around it. Must be called out to kill. Volatile Beetles enter at 1:15 and then every 60 seconds thereafter.',
      },
      {
        id: 'b2-blue-puddle',
        name: 'Blue Tank Acid Spit',
        severity: 'positioning',
        severityLabel: 'Tank Soak',
        rolesAffected: ['tank', 'dps', 'heals'],
        description:
          'Thos spits this at the tank; the tank should stand in it to avoid filling the arena, everyone else needs to avoid this.',
      },
      {
        id: 'b2-spitter',
        name: 'Blight Spitter Induction',
        severity: 'interrupt',
        severityLabel: 'Must CJ',
        timingOrTier: 'T2+',
        rolesAffected: ['yellow', 'dps'],
        description:
          'When spawned, starts an induction that MUST be CJd or creates a large puddle on the person with a green eye (T2+).',
      },
      {
        id: 'b2-pheromones',
        name: "Thossulun's Pheromones / Enraged Attack",
        severity: 'tank-swap',
        severityLabel: 'Tank Buff Rule',
        timingOrTier: 'Every 10s · 10m',
        rolesAffected: ['tank', 'heals'],
        description:
          'Daughters will do an enraged attack on the tank every 10s; this may be prevented by having the "Thossulun\'s Pheromones" effect. She may apply this to you if you are within 10m of Thos. There is a similar effect that the daughters apply that prevents Thos from using enraged attack.',
      },
    ],
  },
  {
    id: 'boss-3',
    index: '04',
    shortNav: 'Boss 3',
    title: 'Rûkhor, the Pale Herald',
    epithet: 'Zabo & the Pale Herald',
    authorCredit: 'By Yaur/Naur (Angmar)',
    metaLine: [
      '2 Phases',
      'Dual Tank Swap on Blood Drain',
      'Sync Necrotic Ooze · 36% / 33% Burn Race',
    ],
    moraleMarkers: [
      { percent: '30s', label: 'Zabo Reflect Shield' },
      { percent: 'T10', label: 'Blood Surge / Wipe Cure' },
      { percent: '36%', label: 'Wait for Blood Surge' },
      { percent: '33%', label: 'Cocoons Pop · DPS Race' },
    ],
    calloutList: [
      'Zabo Shield: CJ to cancel, or ALL DPS stop immediately for 30s (DOTs reflect too)',
      'Mez Bloodless Slaves — never AoE or kill them or Zabo gets huge damage buff',
      'Step OUT then BACK IN the Necrotic Ooze puddle to refresh green debuff in sync',
      'Kill Freed Rhino immediately (50m stomp oneshots squishies)',
      'Cure the tiering damage debuff at or before T10 or wipe everyone within 20m',
      'Hold Rûkhor above 36% until Blood Surge finishes, then Oathies & burn to 0%',
    ],
    phases: [
      {
        id: 'b3-p1',
        title: 'Phase 1 — Zabo & Bloodless Slaves',
        threshold: 'Zabo 100% → 0%',
        summary:
          'DPS down Zabo. Interrupt the shield mechanic to avoid 30 seconds of reflect. Bloodless slaves need to be mezed or Zabo will get a significant damage increase if killed. Avoid whirling rend.',
      },
      {
        id: 'b3-p2',
        title: 'Phase 2 — Rûkhor, Cocoons & Final DPS Race',
        threshold: 'Rûkhor 100% → 36% → 0%',
        summary:
          "Tank swap Rûkhor to manage blood drain, kill the wriggling cocoons and the adds within them. After all wriggling cocoons are destroyed, kill a still cocoon and drop necrotic ooze. Step into Necrotic ooze puddle to avoid Rûkhor from healing. The entire group needs to do this in sync as one person who is drained can heal the boss significantly. After 36% Rûkhor will phase and destroy the remaining cocoons. DPS race to kill before he heals. It's recommended to wait until blood surge is used before phasing.",
      },
    ],
    roles: [
      {
        role: 'tank',
        label: 'Tank Strategy',
        guidance:
          'Dual tank. Face tank both Rûkhor and Zabo. Switch Rûkhor tank when blood drain gets too much. Interrupt AoE power drain.',
      },
      {
        role: 'yellow',
        label: 'Yellow Support',
        guidance:
          'Mez bloodless slaves. CJ Zabo when he puts up his shield. Debuff adds, prio enrage.',
      },
      {
        role: 'dpsSupport',
        label: 'DPS Support',
        guidance:
          'Oathies at start, Oathies Ruk after wriggling cocoons die, if available Oathies Ruk at 36%.',
      },
      {
        role: 'heals',
        label: 'Heals',
        guidance:
          'Stagger fates, keep tank alive. Pop group bubbles and damage reduction during blood surge.',
      },
      {
        role: 'dps',
        label: 'DPS',
        guidance:
          'DPS down Zabo and avoid AoE on bloodless slaves. DPS wriggling cocoon adds. DPS race Ruk.',
      },
    ],
    mechanics: [
      {
        id: 'b3-whirling-rend',
        name: 'Whirling Rend',
        severity: 'cleanse',
        severityLabel: 'Dodge / Cleanse',
        timingOrTier: '4s Induction',
        rolesAffected: ['dps', 'heals', 'tank'],
        description:
          '4 second induction AoE. If a player is hit then the boss regenerates if the wound is not cleansed.',
      },
      {
        id: 'b3-threat-drop',
        name: 'Threat Drop',
        severity: 'tank-swap',
        severityLabel: 'Re-Taunt',
        rolesAffected: ['tank'],
        description: 'Threat drop, need to taunt.',
      },
      {
        id: 'b3-zabo-shield',
        name: "Zabo's Reflect Shield",
        severity: 'interrupt',
        severityLabel: 'CJ or Stop DPS',
        timingOrTier: '30s Reflect',
        rolesAffected: ['yellow', 'dps', 'dpsSupport'],
        quote: '“Show me your strength! Haha! 😂😂”',
        description:
          'Lasts 30 seconds. All DPS must stop when he puts up shields, or DPSers may end up killing themselves. Bleeds/DOTs on the boss will reflect on DPSers. The boss putting up shields may be avoided by a yellow who does conjunctions.',
      },
      {
        id: 'b3-bloodless-slaves',
        name: 'Bloodless Slaves',
        severity: 'wipe-risk',
        severityLabel: 'Mez Only',
        rolesAffected: ['yellow', 'dps'],
        description:
          'If killed, Bloodless Slaves will buff Zabo. Need to mez. Soft DPS race because of this.',
      },
      {
        id: 'b3-necrotic-ooze',
        name: 'Drain Life & Necrotic Ooze Refresh',
        severity: 'positioning',
        severityLabel: 'Group Sync',
        rolesAffected: ['tank', 'yellow', 'dpsSupport', 'heals', 'dps'],
        description:
          'If the boss finishes inducting and a player does not have the green necrotic ooze debuff, he will heal. The necrotic ooze debuff must be refreshed by stepping out and then back in the puddle because it will not refresh on a player already standing in a cocoon puddle.',
      },
      {
        id: 'b3-freed-rhino',
        name: 'Freed Rhino',
        severity: 'add-priority',
        severityLabel: 'Priority Kill',
        timingOrTier: '50m Stomp',
        rolesAffected: ['dps', 'tank'],
        description:
          'Freed Rhino must be DPSd down quickly as stomp can oneshot squishies. 50m range.',
      },
      {
        id: 'b3-phase-burn',
        name: 'Final Phase Cocoon Pop',
        severity: 'burn-window',
        severityLabel: 'DPS Race',
        timingOrTier: '33%–36% Morale',
        rolesAffected: ['dps', 'dpsSupport', 'yellow'],
        description:
          'At 33% morale Ruk phases (wait for Blood Surge around 36% before pushing). Ruk pops all of the remaining cocoons. No more necrotic ooze puddles drop so it is a DPS race before he does his drain life skill.',
      },
      {
        id: 'b3-power-drain',
        name: 'AoE Power Drain',
        severity: 'interrupt',
        severityLabel: 'Tank Interrupt',
        rolesAffected: ['tank'],
        description: 'AoE power drain. Can be interrupted by the tank.',
      },
      {
        id: 'b3-blood-surge',
        name: 'Blood Surge (Group Bleed)',
        severity: 'wipe-risk',
        severityLabel: 'Heavy Raid Bleed',
        rolesAffected: ['heals'],
        description:
          'AoE skill applies strong bleed to entire group. Healers need to lock in — pop group bubbles and damage reduction.',
      },
      {
        id: 'b3-blood-infused',
        name: 'Blood Infused Stacks',
        severity: 'wipe-risk',
        severityLabel: 'Phase Trigger',
        timingOrTier: 'At Tier 10',
        rolesAffected: ['heals', 'tank', 'dps'],
        description:
          'Ruk stacks blood infused over the fight. At tier 10 he will dispel this effect and use "blood surge".',
      },
      {
        id: 'b3-tiering-debuff',
        name: 'Tiering Damage Debuff (20m Wipe)',
        severity: 'cleanse',
        severityLabel: 'Cure <= T10',
        timingOrTier: '20m Wipe',
        rolesAffected: ['dps', 'heals', 'yellow', 'dpsSupport', 'tank'],
        description:
          "Tiers up an effect that increases your incoming and outgoing damage. If you don't cure this effect at or before tier 10 you will wipe everyone in 20m when the effect expires and it will be really funny.",
      },
      {
        id: 'b3-blood-drain',
        name: 'Blood Drain',
        severity: 'tank-swap',
        severityLabel: 'Tank Swap',
        rolesAffected: ['tank', 'heals'],
        description:
          'Ruk stacks this effect on the tank; the tank needs to swap when it gets too hot.',
      },
    ],
  },
  {
    id: 'boss-4',
    index: '05',
    shortNav: 'Boss 4',
    title: 'Shelob',
    epithet: 'The Great Spider of Cirith Ungol',
    authorCredit: 'By Yaur/Naur (Angmar)',
    metaLine: [
      '3 Repeating Phases (95% / 66% / 33%)',
      '4 Torches · 1 Light Bottle (1m 30s CD)',
      '120 Corruptions to Strip (T2+)',
    ],
    moraleMarkers: [
      { percent: '95%', label: 'Ceiling Phase 1' },
      { percent: '66%', label: 'Ceiling Phase 2' },
      { percent: '50%', label: '35% Tank Puddle' },
      { percent: '33%', label: 'Ceiling Phase 3' },
    ],
    calloutList: [
      'Pick up 2–4 Torches (Yellows) and 1 Light Bottle during Phase 1 before 95%',
      'Never stand underneath Shelob during Heaving Belly (instakill)',
      'Hail of Webs (6 players): walk OUT of group and self-POT — avoid premature group cleanses',
      'Ceiling Phase: Stack at Stand Here spot, corral adds, burn dead spawners/stingers/hatchlings',
      'Phase 3: Pop Light Bottle immediately, rip 120 corruptions across 3–4 topples, then Oathies burn',
      'At 50% morale watch for massive 35% morale puddle on tank; full-heal Ambushed targets to 100%',
    ],
    phases: [
      {
        id: 'b4-p1',
        title: 'Phase 1 — Arena Setup & First Push',
        threshold: '100% → 95%',
        summary:
          'Handle binding webs, viscous webs, and distributed attacks. 2–4 players need to pick up torches. 1 player needs to pick up light bottle. DPS to 95%.',
      },
      {
        id: 'b4-p2',
        title: 'Phase 2 — Ceiling Acid Spit & Add Corral',
        threshold: '95% · 66% · 33%',
        summary:
          'Shelob jumps on the ceiling and spits acid puddles, so group up at the Stand Here point. Corral adds. Torch bearers burn dead adds. Minimize new adds spawning to reduce pressure on torch bearers. Kill order: weavers, spawners, ungol-stingers, stalkers, then hatchlings.',
      },
      {
        id: 'b4-p3',
        title: 'Phase 3 — Light Bottle Topples & Corruption Burn',
        threshold: 'Post-Adds · 50% Puddle Shift',
        summary:
          'Use the light bottle immediately. She will flip and you will need to clear her corruptions (120 total on T2+). Do this 3–4 times. Afterward you can flip her and do big DPS burn. She will drop acid puddles during this time. Repeat Phase 2 and 3 at 66% morale and 33% morale. At 50% morale she will drop more % morale puddles.',
      },
    ],
    addPriority: [
      'Weavers (Trap/Disable)',
      'Ungol Spawners',
      'Ungol-Stingers',
      'Stalkers',
      'Brood Hatchlings',
    ],
    roles: [
      {
        role: 'tank',
        label: 'Tank Strategy',
        guidance:
          'Dual tank Shelob. Be aware of frontal distributed and acidic fangs DoT. Switch off when DoT is too heavy. Off-tank stands with main tank to help with frontal distributed.',
      },
      {
        role: 'yellow',
        label: 'Yellow Support',
        guidance:
          'Pick up torches. Enrage spawners. Prio enrage on boss during DPS. Corruption rip when ready.',
      },
      {
        role: 'dpsSupport',
        label: 'DPS Support',
        guidance:
          'Oathies burn when Shelob is flipped and corruptions are gone. Corruption rip when ready.',
      },
      {
        role: 'heals',
        label: 'Heals',
        guidance:
          'Be aware of heavy DoTs on players and prepare for distributed. Full heal ambushed players (100% morale restore to cure).',
      },
      {
        role: 'dps',
        label: 'DPS',
        guidance:
          'Focus freeing trapped players. Corruption rip. Use DPS cooldowns during boss phases. DPS spawners/weavers first, follow TA.',
      },
    ],
    mechanics: [
      {
        id: 'b4-heaving-belly',
        name: 'Heaving Belly',
        severity: 'wipe-risk',
        severityLabel: 'Instakill Underneath',
        rolesAffected: ['tank', 'dps', 'heals', 'yellow', 'dpsSupport'],
        description:
          'Heaving bellay is a heavy distributed. Instakill when underneath Shelob.',
      },
      {
        id: 'b4-binding-webs',
        name: 'Binding Webs',
        severity: 'add-priority',
        severityLabel: 'Free Ally',
        rolesAffected: ['dps', 'dpsSupport', 'yellow'],
        description:
          "Shelob will attack a random ally and encase them in webs. The raid must DPS down the webs and free them or else Shelob will eat them and regenerate. Does not affect Shelob's main target.",
      },
      {
        id: 'b4-threat-drop',
        name: 'Threat Drop',
        severity: 'tank-swap',
        severityLabel: 'Re-Taunt',
        rolesAffected: ['tank'],
        description: 'Threat drop.',
      },
      {
        id: 'b4-hail-of-webs',
        name: 'Hail of Webs',
        severity: 'cleanse',
        severityLabel: 'Walk Out & Pot',
        timingOrTier: '6 Players',
        rolesAffected: ['dps', 'heals', 'yellow', 'dpsSupport', 'tank'],
        description:
          "Shelob will randomly attack 6 players and place hail of webs on them. Each player needs to walk out of the group and POT the effect. Group cleanses may drop other's webs prematurely.",
      },
      {
        id: 'b4-frontal-cleaves',
        name: 'Frontal Cleaves & Distributed',
        severity: 'positioning',
        severityLabel: 'Tank Stack',
        rolesAffected: ['tank'],
        description:
          'Various frontal cleaves. Off tank should stand with main tank to help with distributed.',
      },
      {
        id: 'b4-light-bottle',
        name: 'Light Bottle',
        severity: 'burn-window',
        severityLabel: 'Boss Topple Item',
        timingOrTier: '1m 30s CD',
        rolesAffected: ['yellow', 'dpsSupport', 'heals', 'dps'],
        description:
          'This item will appear on the floor and a player must find and put it into their inventory. Upon use, this will cause Shelob to flip over. Age-old hide is removed for the duration of the burn. 1m30s cooldown.',
      },
      {
        id: 'b4-corruptions',
        name: 'Age-Old Hide (120 Corruptions)',
        severity: 'interrupt',
        severityLabel: 'Corruption Rip',
        timingOrTier: '120 Stacks · T2+',
        rolesAffected: ['dps', 'yellow', 'dpsSupport', 'tank'],
        description:
          'The raid must remove 120 corruptions on Shelob before DPS. Only vulnerable during topples (T2+).',
      },
      {
        id: 'b4-spawners',
        name: 'Ungol Spawners & Brood Hatchlings',
        severity: 'add-priority',
        severityLabel: 'Kill & Burn Corpses',
        rolesAffected: ['dps', 'yellow'],
        description:
          'When Shelob goes on the ceiling, Ungol spawners will start creating brood hatchlings. These need to be burned by designated players after dying or else Shelob will eat them and regenerate. The spawners themselves along with stingers also need to be burned.',
      },
      {
        id: 'b4-feasted',
        name: 'Unburned Corpse Buff',
        severity: 'wipe-risk',
        severityLabel: 'Boss Buff / Regen',
        rolesAffected: ['yellow', 'dps'],
        description:
          'Shelob will eat any spiders that are not burned during add phase and gain this buff.',
      },
      {
        id: 'b4-aura',
        name: '10m Permanent Aura',
        severity: 'positioning',
        severityLabel: 'Aura Cycle',
        timingOrTier: 'T5 → 20s Immunity · T2+',
        rolesAffected: ['tank', 'dps', 'heals'],
        description:
          'Permanent aura in 10m. Tiers up to t5 then applies an immunity to it for 20 seconds (T2+).',
      },
      {
        id: 'b4-torches',
        name: 'Arena Torches (4)',
        severity: 'burn-window',
        severityLabel: 'Corpse Burn Item',
        timingOrTier: '4 Torches',
        rolesAffected: ['yellow'],
        description:
          "There will be 4 torches around the arena. Designated people (yellows) need to pick them up and burn the add's corpses during the add phase. Burn spawners first when available.",
      },
      {
        id: 'b4-weavers',
        name: 'Weavers',
        severity: 'add-priority',
        severityLabel: '1st Kill Priority',
        rolesAffected: ['dps', 'yellow'],
        description: 'These can trap/disable players. 1st kill priority.',
      },
      {
        id: 'b4-ambushed',
        name: 'Ambushed',
        severity: 'cleanse',
        severityLabel: '100% Morale Cure',
        rolesAffected: ['heals'],
        description: 'To cure, player needs a 100% morale restore.',
      },
      {
        id: 'b4-massive-puddle',
        name: 'Massive Tank Puddle',
        severity: 'positioning',
        severityLabel: '35% Morale Hit',
        timingOrTier: 'Starts at 50% HP',
        rolesAffected: ['tank', 'dps', 'heals'],
        description:
          'Spawns massive puddle on tank. Does 35% morale damage. This starts when Shelob is at 50% health.',
      },
      {
        id: 'b4-acidic-fangs',
        name: 'Acidic Fangs',
        severity: 'tank-swap',
        severityLabel: 'Tank Swap',
        rolesAffected: ['tank', 'heals'],
        description: 'Tank swap when DoT is too heavy.',
      },
      {
        id: 'b4-trailing-puddle',
        name: 'Trailing Acid Puddle',
        severity: 'positioning',
        severityLabel: 'Ground Hazard',
        rolesAffected: ['tank', 'dps', 'heals'],
        description: 'Trailing puddle Shelob leaves behind.',
      },
    ],
  },
];

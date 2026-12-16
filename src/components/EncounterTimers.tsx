import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const BeetleSpawnTimer: React.FC = () => {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  // First Volatile Beetle enters at 1:15 (75s), then every 60s thereafter.
  const firstSpawn = 75;
  let nextWaveNum = 1;
  let secondsToNext = firstSpawn - elapsed;

  if (elapsed >= firstSpawn) {
    const afterFirst = elapsed - firstSpawn;
    const completedAfterFirst = Math.floor(afterFirst / 60);
    nextWaveNum = completedAfterFirst + 2;
    secondsToNext = 60 - (afterFirst % 60);
  }

  const isImminent = running && secondsToNext <= 10;

  return (
    <div className="border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/60 dark:bg-[#161412] p-5">
      <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#DDD5C7] dark:border-[#2B2622]">
        <span className="font-display text-sm font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
          Volatile Beetle Timer
        </span>
        <span className="font-mono-tabular text-xs text-[#6B6359] dark:text-[#9B9287]">
          1:15 + Every 60s
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 my-4">
        <div>
          <div className="text-xs text-[#6B6359] dark:text-[#9B9287]">Pull Elapsed</div>
          <div className="font-mono-tabular text-2xl font-semibold text-[#1C1917] dark:text-[#E6DFD5] mt-0.5">
            {formatClock(elapsed)}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#6B6359] dark:text-[#9B9287]">
            Next Beetle (#{nextWaveNum})
          </div>
          <div
            className={`font-mono-tabular text-2xl font-semibold mt-0.5 ${
              isImminent
                ? 'text-[#B24036] dark:text-[#E07368]'
                : 'text-[#8C5A1B] dark:text-[#C89B54]'
            }`}
          >
            {formatClock(secondsToNext)}
          </div>
        </div>
      </div>

      {isImminent && (
        <p className="text-xs font-medium text-[#B24036] dark:text-[#E07368] mb-3">
          Call out Volatile Beetle #{nextWaveNum} — burn before explosion.
        </p>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#8C5A1B] dark:bg-[#C89B54] text-[#F7F4EE] dark:text-[#0F0E0D] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {running ? 'Pause Timer' : elapsed > 0 ? 'Resume Timer' : 'Start Pull Timer'}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setElapsed(0);
          }}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#CFC5B4] dark:border-[#342E29] text-[#1C1917] dark:text-[#E6DFD5] hover:bg-[#E5DEC9]/60 dark:hover:bg-[#221E1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>
    </div>
  );
};

export const ShelobToolsWidget: React.FC = () => {
  const [bottleRemaining, setBottleRemaining] = useState(0);
  const [corruptionsCleared, setCorruptionsCleared] = useState(0);

  useEffect(() => {
    if (bottleRemaining <= 0) return;
    const id = window.setInterval(() => {
      setBottleRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [bottleRemaining]);

  const pct = Math.min(100, Math.round((corruptionsCleared / 120) * 100));

  return (
    <div className="border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/60 dark:bg-[#161412] p-5 space-y-5">
      {/* Light Bottle 1m30s CD */}
      <div>
        <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#DDD5C7] dark:border-[#2B2622]">
          <span className="font-display text-sm font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
            Light Bottle Cooldown
          </span>
          <span className="font-mono-tabular text-xs text-[#6B6359] dark:text-[#9B9287]">
            1m 30s CD
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 mt-3">
          <div>
            <div className="font-mono-tabular text-2xl font-semibold text-[#8C5A1B] dark:text-[#C89B54]">
              {bottleRemaining > 0 ? formatClock(bottleRemaining) : 'Ready'}
            </div>
            <div className="text-xs text-[#6B6359] dark:text-[#9B9287]">
              {bottleRemaining > 0 ? 'Recharging topple' : 'Use immediately in Phase 3'}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBottleRemaining(90)}
              className="px-3.5 py-2 text-xs font-semibold bg-[#8C5A1B] dark:bg-[#C89B54] text-[#F7F4EE] dark:text-[#0F0E0D] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              Use Bottle
            </button>
            {bottleRemaining > 0 && (
              <button
                type="button"
                onClick={() => setBottleRemaining(0)}
                className="px-2.5 py-2 text-xs border border-[#CFC5B4] dark:border-[#342E29] text-[#1C1917] dark:text-[#E6DFD5] hover:bg-[#E5DEC9]/60 dark:hover:bg-[#221E1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 120 Corruptions Tracker */}
      <div className="pt-4 border-t border-[#DDD5C7] dark:border-[#2B2622]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-display text-sm font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
            Age-Old Hide Corruptions
          </span>
          <span className="font-mono-tabular text-xs font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
            {corruptionsCleared} / 120 ({pct}%)
          </span>
        </div>

        <div className="w-full h-2 bg-[#DDD5C7] dark:bg-[#2B2622] mt-2.5 overflow-hidden">
          <div
            className="h-full bg-[#8C5A1B] dark:bg-[#C89B54] transition-transform origin-left duration-200"
            style={{ transform: `scaleX(${corruptionsCleared / 120})` }}
          />
        </div>

        <div className="flex items-center gap-2 mt-3">
          <button
            type="button"
            onClick={() => setCorruptionsCleared((c) => Math.min(120, c + 10))}
            className="px-3 py-1.5 text-xs font-mono-tabular font-medium border border-[#CFC5B4] dark:border-[#342E29] text-[#1C1917] dark:text-[#E6DFD5] hover:bg-[#E5DEC9]/60 dark:hover:bg-[#221E1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            +10 Rip
          </button>
          <button
            type="button"
            onClick={() => setCorruptionsCleared((c) => Math.min(120, c + 30))}
            className="px-3 py-1.5 text-xs font-mono-tabular font-medium border border-[#CFC5B4] dark:border-[#342E29] text-[#1C1917] dark:text-[#E6DFD5] hover:bg-[#E5DEC9]/60 dark:hover:bg-[#221E1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            +30 Topple
          </button>
          <button
            type="button"
            onClick={() => setCorruptionsCleared(0)}
            className="ml-auto px-3 py-1.5 text-xs text-[#6B6359] dark:text-[#9B9287] hover:text-[#1C1917] dark:hover:text-[#E6DFD5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reset
          </button>
        </div>

        {corruptionsCleared >= 120 && (
          <p className="text-xs font-semibold text-[#4E6B36] dark:text-[#8FB570] mt-2">
            120 corruptions cleared — flip Shelob and pop Oathies for full DPS burn.
          </p>
        )}
      </div>
    </div>
  );
};

export const RukhorStackWidget: React.FC = () => {
  const [bloodInfused, setBloodInfused] = useState(0);

  return (
    <div className="border border-[#DDD5C7] dark:border-[#2B2622] bg-[#EFEAE1]/60 dark:bg-[#161412] p-5">
      <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#DDD5C7] dark:border-[#2B2622]">
        <span className="font-display text-sm font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
          Blood Infused Tracker
        </span>
        <span className="font-mono-tabular text-xs text-[#6B6359] dark:text-[#9B9287]">
          Surge at T10
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 my-3">
        <div className="font-mono-tabular text-2xl font-semibold text-[#1C1917] dark:text-[#E6DFD5]">
          Tier {bloodInfused} <span className="text-sm font-normal text-[#6B6359] dark:text-[#9B9287]">/ 10</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setBloodInfused((v) => (v >= 10 ? 0 : v + 1))}
            className="px-3.5 py-1.5 text-xs font-semibold bg-[#8C5A1B] dark:bg-[#C89B54] text-[#F7F4EE] dark:text-[#0F0E0D] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            {bloodInfused >= 10 ? 'Surge Cleared' : '+1 Stack'}
          </button>
          <button
            type="button"
            onClick={() => setBloodInfused(0)}
            className="px-2.5 py-1.5 text-xs border border-[#CFC5B4] dark:border-[#342E29] text-[#1C1917] dark:text-[#E6DFD5] hover:bg-[#E5DEC9]/60 dark:hover:bg-[#221E1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      <p className="text-xs text-[#6B6359] dark:text-[#9B9287]">
        {bloodInfused >= 8
          ? 'Blood Surge imminent — healers prep group bubbles & damage reduction. Hold 36% push until Surge fires.'
          : 'At Tier 10, Rûkhor dispels Blood Infused and casts Blood Surge. Wait for it before pushing past 36%.'}
      </p>
    </div>
  );
};

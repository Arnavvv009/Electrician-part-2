import { lazy, Suspense } from 'react';
import type { ComponentType } from 'react';
import type { Unit } from '@/data/types';
import { useT } from '@/translations';

const SIMS: Record<number, ComponentType> = {
  1: lazy(() => import('@/simulations/Sim01PowerTriangle')),
  2: lazy(() => import('@/simulations/Sim02StarDelta')),
  3: lazy(() => import('@/simulations/Sim03MotorCurve')),
  4: lazy(() => import('@/simulations/Sim04Starter')),
  5: lazy(() => import('@/simulations/Sim05PFC')),
  6: lazy(() => import('@/simulations/Sim06VFD')),
  7: lazy(() => import('@/simulations/Sim07Discrimination')),
  8: lazy(() => import('@/simulations/Sim08LoopRCD')),
  9: lazy(() => import('@/simulations/Sim09Metering')),
  10: lazy(() => import('@/simulations/Sim10SolarSizing')),
};

export default function Simulate({ unit }: { unit: Unit }) {
  const { t } = useT();
  const Sim = SIMS[unit.id];
  return (
    <div className="grid gap-3 stage-in" data-testid="stage-simulate">
      <p className="text-sm text-mute max-w-2xl">{t.unit.simHelp}</p>
      <Suspense fallback={<div className="panel p-8 text-center text-mute">{t.sim.loading}</div>}>
        {/* key resets the simulation when the unit changes */}
        <Sim key={unit.id} />
      </Suspense>
    </div>
  );
}

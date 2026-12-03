'use client';
import type { ReactNode } from 'react';
import { RotateSim } from './explore-sims';
import { FoldQuad, Diagonals, TurnQuad, MirrorGrid, FoldFigure, SpinMirror, InkBlot, Pinwheel } from './symmetry-sims';
import { ParityDots, PlusMinus, Remainders, DivisibilityTester, MissingDigit, DigitalRoot, Reversal } from './numberplay-sims';
import { GstChain, RecurringDeposit, SharesReturn, InequationLine, QuadraticRoots, RatioKinds, RemainderPlot, MatrixMultiply, ProgressionBars, GpBars, ReflectPoint, SectionPoint, SlopeLines, SimilarScale, LocusMove, CircleAngles, TangentLength, TangentConstruction, SolidsCompare, TrigTriangle, HeightsSim, HistogramOgive, DiceGrid } from './icse10-sims';
import './explore-sims.css';

/** Simulations that sit inside a notes session, next to the idea they teach. A lesson names one or more of these keys in its "sims" field. */
const INLINE: Record<string, () => ReactNode> = {
  'fold-figure': () => <FoldFigure />, 'spin-mirror': () => <SpinMirror />, 'fold-quad': () => <FoldQuad />, 'diagonals': () => <Diagonals />,
  'mirror-grid': () => <MirrorGrid />, 'ink-blot': () => <InkBlot />, 'pinwheel': () => <Pinwheel />, 'turn-shape': () => <RotateSim />, 'turn-quad': () => <TurnQuad />,
  'parity-dots': () => <ParityDots />, 'plus-minus': () => <PlusMinus />, 'remainders': () => <Remainders />, 'divisibility': () => <DivisibilityTester />,
  'icse10-gst': () => <GstChain />, 'icse10-rd': () => <RecurringDeposit />, 'icse10-shares': () => <SharesReturn />, 'icse10-ineq': () => <InequationLine />,
  'icse10-quadratic': () => <QuadraticRoots />, 'icse10-ratio': () => <RatioKinds />, 'icse10-remainder': () => <RemainderPlot />, 'icse10-matrix': () => <MatrixMultiply />,
  'icse10-ap': () => <ProgressionBars />, 'icse10-gp': () => <GpBars />, 'icse10-reflect': () => <ReflectPoint />, 'icse10-section': () => <SectionPoint />, 'icse10-lines': () => <SlopeLines />,
  'icse10-similar': () => <SimilarScale />, 'icse10-locus': () => <LocusMove />, 'icse10-circle': () => <CircleAngles />, 'icse10-tangent': () => <TangentLength />, 'icse10-construct': () => <TangentConstruction />,
  'icse10-solids': () => <SolidsCompare />, 'icse10-trig': () => <TrigTriangle />, 'icse10-heights': () => <HeightsSim />, 'icse10-hist': () => <HistogramOgive />, 'icse10-dice': () => <DiceGrid />,
  'missing-digit': () => <MissingDigit />, 'digital-root': () => <DigitalRoot />, 'reversal': () => <Reversal />,
};
export default function InlineSims({ ids }: { ids: string[] }) {
  const list = ids.filter((id) => INLINE[id]);
  if (!list.length) return null;
  return <div className="notes-explore ir-inline-sim"><p className="ir-inline-sim-label">Try it yourself</p>{list.map((id) => <div key={id}>{INLINE[id]()}</div>)}</div>;
}

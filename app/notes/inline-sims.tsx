'use client';
import type { ReactNode } from 'react';
import { RotateSim } from './explore-sims';
import { FoldQuad, Diagonals, TurnQuad, MirrorGrid, FoldFigure, SpinMirror, InkBlot, Pinwheel } from './symmetry-sims';
import { ParityDots, PlusMinus, Remainders, DivisibilityTester, MissingDigit, DigitalRoot, Reversal } from './numberplay-sims';
import { GstChain, RecurringDeposit, SharesReturn, InequationLine, QuadraticRoots, RatioKinds, RemainderPlot, MatrixMultiply, ProgressionBars, GpBars, ReflectPoint, SectionPoint, SlopeLines, SimilarScale, LocusMove, CircleAngles, TangentLength, TangentConstruction, SolidsCompare, TrigTriangle, HeightsSim, HistogramOgive, DiceGrid } from './icse10-sims';
import { RationalLine, PowerLadder, OddSquares, CubeStack, ReverseDigits, VennCount, PercentGrid, PriceChain, VariationGraph, AreaMultiply, BalanceEquation, QuadFamily, EulerSolids, TrapeziumDouble, CylinderNet, PieBuilder } from './icse8-sims';
import { CompoundGrowth, ExpandSquare, TileFactor, SimultaneousLines, IndexLadder, SidesAngles, MidpointTheorem, PythagorasSquares, PolygonAngles, ShearArea, ChordDistance, HistogramBuilder, HeronTriangle, CircleUnroll, CuboidNet, StandardAngles, PointPlotter, DistanceTriangle } from './icse9-sims';
import './explore-sims.css';

/** Simulations that sit inside a notes session, next to the idea they teach. A lesson names one or more of these keys in its "sims" field. */
const INLINE: Record<string, () => ReactNode> = {
  'icse8-numline': () => <RationalLine />, 'icse8-power': () => <PowerLadder />, 'icse8-squares': () => <OddSquares />, 'icse8-cubes': () => <CubeStack />, 'icse8-digits': () => <ReverseDigits />, 'icse8-venn': () => <VennCount />, 'icse8-percent': () => <PercentGrid />, 'icse8-profit': () => <PriceChain />, 'icse8-vary': () => <VariationGraph />, 'icse8-area': () => <AreaMultiply />, 'icse8-balance': () => <BalanceEquation />, 'icse8-quad': () => <QuadFamily />, 'icse8-euler': () => <EulerSolids />, 'icse8-trap': () => <TrapeziumDouble />, 'icse8-cyl': () => <CylinderNet />, 'icse8-pie': () => <PieBuilder />,
  'icse9-ci': () => <CompoundGrowth />, 'icse9-expand': () => <ExpandSquare />, 'icse9-tiles': () => <TileFactor />, 'icse9-simul': () => <SimultaneousLines />, 'icse9-indices': () => <IndexLadder />, 'icse9-sides': () => <SidesAngles />, 'icse9-midpoint': () => <MidpointTheorem />, 'icse9-pythag': () => <PythagorasSquares />, 'icse9-polygon': () => <PolygonAngles />, 'icse9-shear': () => <ShearArea />, 'icse9-chord': () => <ChordDistance />, 'icse9-hist': () => <HistogramBuilder />, 'icse9-heron': () => <HeronTriangle />, 'icse9-circle': () => <CircleUnroll />, 'icse9-cuboid': () => <CuboidNet />, 'icse9-standard': () => <StandardAngles />, 'icse9-plot': () => <PointPlotter />, 'icse9-distance': () => <DistanceTriangle />,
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

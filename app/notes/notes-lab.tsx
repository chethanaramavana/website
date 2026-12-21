'use client';
import Cbse89Lab from './cbse89-lab';
import CollinearityLab from './collinearity-lab';
import PolynomialValuesLab from './polynomial-values-lab';
import InvestigationLab from '@/app/maths-basics/labs/investigation-lab';
import '@/app/maths-basics/basics.css';
import '@/app/maths-basics/concept-lesson.css';

/** A Maths Step by Step simulation shown inside chapter notes. */
export default function NotesLab({slug, index}: {slug: string; index: number}) {
  if (slug === 'polynomial-values') return <div className="ir-lab-host identity-learning"><div className="basics"><div className="concept-lesson"><PolynomialValuesLab /></div></div></div>;
  if (slug === 'coordinate-collinearity') return <div className="ir-lab-host identity-learning"><div className="basics"><div className="concept-lesson"><CollinearityLab /></div></div></div>;
  return <div className="ir-lab-host identity-learning"><div className="basics"><div className="concept-lesson">{slug.startsWith('cbse89-') ? <Cbse89Lab kind={slug.slice(7)} /> : <InvestigationLab slug={slug} index={index} />}</div></div></div>;
}

import LessonModel from './lesson-model';

export default function LessonPicture({ slug }: { slug: string }) {
  if (['ratios-in-a-recipe', 'area-and-perimeter', 'probability-in-a-bag'].includes(slug)) return <LessonModel slug={slug} />;
  if (slug === 'equivalent-fractions') {
    return (
      <figure className="sample-picture">
        <div role="img" aria-label="Two equal-sized strips. One of two parts is shaded in the first, and two of four parts in the second.">
          {[2, 4].map(parts => (
            <div className="sample-bar-row" key={parts}>
              <div className="sample-bar">
                {Array.from({ length: parts }, (_, i) => <span key={i} className={i < parts / 2 ? 'sample-shaded' : undefined} />)}
              </div>
              <strong>{parts / 2}/{parts}</strong>
            </div>
          ))}
        </div>
        <figcaption>Both shaded lengths are equal. Cutting each piece in half changes the number of pieces, while the shaded amount stays the same.</figcaption>
      </figure>
    );
  }
  if (slug === 'percentages') {
    return (
      <figure className="sample-picture">
        <div className="sample-grid" role="img" aria-label="A grid of 100 equal squares with the first 25 shaded.">
          {Array.from({ length: 100 }, (_, i) => <span key={i} className={i < 25 ? 'sample-shaded' : undefined} />)}
        </div>
        <figcaption>25 shaded squares out of 100 represent 25%, or one quarter of the grid.</figcaption>
      </figure>
    );
  }
  return (
    <figure className="sample-picture">
      <div className="sample-balance" role="img" aria-label="Three identical bags, each labelled x, plus two marbles balance fourteen marbles.">
        <div className="sample-balance-group">
          {[1, 2, 3].map(i => <span className="sample-bag" key={i}>x</span>)}
          <span>+ 2 marbles</span>
        </div>
        <strong>=</strong>
        <div className="sample-balance-group"><strong>14 marbles</strong></div>
      </div>
      <figcaption>Each bag holds the same number of marbles. Three bags and two extra marbles balance fourteen marbles.</figcaption>
    </figure>
  );
}

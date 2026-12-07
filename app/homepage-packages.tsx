import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const whatsAppNumber = '919353928169';
const askOnWhatsApp = (title: string) => `https://wa.me/${whatsAppNumber}?text=` + encodeURIComponent(`Hello Ramavana Mathematical Center, I have a question about the ${title}.`);

const packages = [
  { board: 'CBSE · Class 10', title: 'Complete Practice Package', price: '₹1,000', until: 'Access until 31 March 2027', href: '/cbse/grade-10/complete-package', points: ['Written papers for every chapter', 'Full sample papers', '30-question MCQ test for every chapter'] },
  { board: 'CBSE · Class 12', title: 'Board Exam Package', price: '₹1,500', until: 'Access until 31 May 2027', href: '/cbse/grade-12/board-package', points: ['Six full 80-mark sample papers', 'Board practice papers for every chapter', 'MCQ test for every chapter'] },
  { board: 'ICSE · Class 10', title: 'Complete Practice Package', price: '₹1,000', until: 'Access until 31 March 2027', href: '/icse/grade-10/complete-package', points: ['Written papers for every chapter', 'Full ICSE sample papers', 'MCQ test for every chapter'] },
  { board: 'JEE · Class 11 and 12', title: 'JEE Package', price: '₹2,500', until: 'JEE Main and Advanced', href: '/jee/package', points: ['JEE papers for each chapter', '12 full entrance papers', 'Worked solutions'] },
];

const freeTests = [
  { label: 'CBSE Class 10 · Real Numbers', href: '/cbse/grade-10/ch-1/mcq' },
  { label: 'CBSE Class 12 · Relations and Functions', href: '/cbse/grade-12/ch-1/mcq' },
];

export default function HomepagePackages() {
  return (
    <section id="packages" className="rmc-packages" aria-labelledby="packages-title">
      <div className="rmc-section-heading">
        <p className="rmc-eyebrow">Exam packages · one payment, no renewal</p>
        <h2 id="packages-title">Everything for the board exam, in one package.</h2>
      </div>
      <div className="rmc-package-grid">
        {packages.map((p) => (
          <article key={p.href} className="rmc-package-card">
            <span className="rmc-eyebrow">{p.board}</span>
            <h3>{p.title}</h3>
            <p className="rmc-package-price">{p.price}</p>
            <ul>{p.points.map((point) => <li key={point}><CheckCircle2 aria-hidden="true" />{point}</li>)}</ul>
            <small>{p.until}</small>
            <a className="rmc-button" href={p.href}>See the package<ArrowRight aria-hidden="true" /></a>
            <a className="rmc-text-link" href={askOnWhatsApp(`${p.board} ${p.title}`)} target="_blank" rel="noopener noreferrer">Ask a question on WhatsApp<ArrowUpRight aria-hidden="true" /></a>
          </article>
        ))}
      </div>
      <div className="rmc-free-tests">
        <p><strong>Not sure yet?</strong> Try a full 30-question MCQ test free. You get your marks and every worked solution.</p>
        <div>{freeTests.map((t) => <a key={t.href} className="rmc-button rmc-button-outline" href={t.href}>{t.label}<ArrowRight aria-hidden="true" /></a>)}</div>
      </div>
    </section>
  );
}

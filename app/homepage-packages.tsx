const packages = [
  { board: 'CBSE · Class 10', title: 'Complete Practice Package', price: '₹999', until: 'Until 31 March 2027', href: '/cbse/grade-10/complete-package', description: 'Written chapter papers, full sample papers and chapter MCQ tests.' },
  { board: 'CBSE · Class 12', title: 'Board Exam Package', price: '₹1,499', until: 'Until 31 May 2027', href: '/cbse/grade-12/board-package', description: 'Six full sample papers, board practice papers and chapter MCQ tests.' },
  { board: 'ICSE · Class 10', title: 'Complete Practice Package', price: '₹999', until: 'Until 31 March 2027', href: '/icse/grade-10/complete-package', description: 'Written chapter papers, full ICSE sample papers and chapter MCQ tests.' },
  { board: 'JEE · Classes 11 and 12', title: 'JEE Package', price: '₹2,499', until: 'JEE Main and Advanced', href: '/jee/package', description: 'Chapter practice, 12 full entrance papers and worked solutions.' },
];
export default function HomepagePackages() {
  return <section id="packages" className="rmc-packages" aria-labelledby="packages-title">
    <div className="rmc-section-heading"><h2 id="packages-title">Exam practice packages</h2><p>Choose your class. One payment, no renewal. Individual chapter tests are also available.</p></div>
    <ul className="rmc-package-list">{packages.map(p => <li key={p.href}><a href={p.href}>
      <div className="rmc-package-name"><span>{p.board}</span><h3>{p.title}</h3></div>
      <p>{p.description}<small>{p.until}</small></p>
      <div className="rmc-package-cost"><strong>{p.price}</strong><span>View package</span></div>
    </a></li>)}</ul>
  </section>;
}

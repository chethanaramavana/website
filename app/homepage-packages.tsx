const packages = [
  { board: 'CBSE · Class 10', title: 'Complete Practice Package', price: '₹999', until: 'Until 31 March 2027', href: '/cbse/grade-10/complete-package', description: 'Written chapter papers, full sample papers and chapter MCQ tests.' },
  { board: 'CBSE · Class 12', title: 'Board Exam Package', price: '₹1,499', until: 'Until 31 May 2027', href: '/cbse/grade-12/board-package', description: 'Six full sample papers, board practice papers and chapter MCQ tests.' },
  { board: 'ICSE · Class 10', title: 'Complete Practice Package', price: '₹999', until: 'Until 31 March 2027', href: '/icse/grade-10/complete-package', description: 'Written chapter papers, full ICSE sample papers and chapter MCQ tests.' },
  { board: 'JEE · Classes 11 and 12', title: 'JEE Package', price: '₹2,499', until: 'JEE Main and Advanced', href: '/jee/package', description: 'Chapter practice, 12 full entrance papers and worked solutions.' },
];
export default function HomepagePackages() {
  return <section id="packages" className="home-section home-container" aria-labelledby="packages-title">
    <h2 id="packages-title">Exam packages</h2>
    <ul className="home-package-list">{packages.map(p => <li key={p.href}>
      <p className="home-package-board">{p.board}</p><h3>{p.title}</h3>
      <strong className="home-package-price">{p.price}</strong>
      <p className="home-package-offer">{p.until}</p><p className="home-package-description">{p.description}</p>
      <a className="home-button" href={p.href} aria-label={`View ${p.board} ${p.title}`}>View package</a>
    </li>)}</ul>
  </section>;
}

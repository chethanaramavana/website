'use client';

import { useState } from 'react';
import { Check, ChevronDown, Menu, X } from 'lucide-react';
import HomepagePackages from './homepage-packages';
import Brand from './brand';
import './homepage.css';
import { siteContact } from '@/lib/site-contact';

const whatsAppUrl = 'https://wa.me/919353928169?text=' + encodeURIComponent('Hello Ramavana Mathematical Center, I would like to know more about maths practice for my child.');

export default function Homepage({ signedIn = false }: { signedIn?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="identity-home rmc-homepage">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Inter:wght@400;500;600;700&display=swap" precedence="homepage" />
      <a className="rmc-skip" href="#main-content">Skip to content</a>
      <header className="home-header home-container">
        <Brand />
        <button className="home-menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="homepage-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav id="homepage-nav" className={`home-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation" onClick={event => { if ((event.target as HTMLElement).closest('a')) setMenuOpen(false); }}>
          <a href="#syllabus">Classes</a><a href="/free-notes">Free Notes</a><a href="#packages">Packages</a><a href="#how-it-works">How it works</a><a href="/contact">Contact</a>
          <details className="home-more" onKeyDown={event => { if (event.key === 'Escape') event.currentTarget.open = false; }}>
            <summary>More<ChevronDown aria-hidden="true" /></summary>
            <div><a href="/sample-learning">Sample lessons</a><a href="/previous-papers">Past papers</a><a href="/puzzles-and-facts">Puzzles and Facts</a><a href="/maths-around-us">Maths Around Us</a><a href="/about">About us</a><a href="/careers">Careers</a><a href="/contact">Contact</a><a href="/teacher">Teacher log in</a><a href={siteContact.group} target="_blank" rel="noopener noreferrer">Join our WhatsApp group</a></div>
          </details>
          <a className="home-button home-login" href="/student">{signedIn ? 'My learning' : 'Log in'}</a>
        </nav>
      </header>

      <main id="main-content">
        <section className="home-hero-band" aria-labelledby="homepage-title">
          <div className="home-container home-hero">
            <div className="home-hero-copy">
              <p className="home-label">CBSE and ICSE · Classes 6 to 12</p>
              <h1 id="homepage-title">Board exams are near. Know where your child will lose marks.</h1>
              <p className="home-intro">Exam-style papers, instant MCQ marks, and written answers checked by professional mathematicians in Bengaluru.</p>
              <div className="home-actions"><a className="home-button" href="#syllabus">Choose your class</a><a className="home-button home-button-orange" href="/cbse/grade-10/ch-1/mcq">Try a free test</a><a className="home-button home-button-basics" href="/maths-basics">Maths Basics</a></div>
              <ul className="home-checks"><li><Check aria-hidden="true" />Notes for every chapter</li><li><Check aria-hidden="true" />30-question MCQ tests</li><li><Check aria-hidden="true" />Teacher-marked papers</li></ul>
            </div>
            <figure className="home-student-photo">
              <img src="/students-studying.webp" alt="Student studying mathematics" width="1200" height="600" fetchPriority="high" />
              <figcaption className="home-result-card">
                <span className="home-score" aria-hidden="true">24</span>
                <span className="home-result-text"><small>Example result</small><span><strong>Marks: 24 / 30</strong> — MCQ result in seconds</span></span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="syllabus" className="home-section home-container" aria-labelledby="syllabus-title">
          <h2 id="syllabus-title">Choose your class</h2>
          <p className="home-section-intro">Open the chapter list for your board and class.</p>
          <div className="home-class-boards">
            {([{ name: 'CBSE', grades: [6,7,8,9,10,11,12] }, { name: 'ICSE', grades: [6,7,8,9,10] }] as const).map(board => <div className={`home-board home-board-${board.name.toLowerCase()}`} key={board.name}>
              <h3>{board.name}</h3>
              <div className="home-class-tiles">{board.grades.map(grade => <a key={grade} href={`/${board.name.toLowerCase()}/grade-${grade}`} aria-label={`${board.name} Class ${grade}`}><span>Class</span><strong>{grade}</strong></a>)}</div>
            </div>)}
          </div>
          <a className="home-text-link home-past-papers" href="/previous-papers">See past board papers <span aria-hidden="true">→</span></a>
        </section>

        <section className="home-free-band" aria-labelledby="start-free-title">
          <div className="home-container home-section">
            <h2 id="start-free-title">Start free</h2>
            <p className="home-section-intro">No payment. Read the notes and try a test first.</p>
            <div className="home-free-cards">
              <article><h3>Free notes</h3><p>14 complete chapters. No sign-in needed.</p><a className="home-text-link" href="/free-notes">Read free notes <span aria-hidden="true">→</span></a></article>
              <article><h3>Free sample test</h3><p>30 MCQs with instant marks and worked solutions.</p><div className="home-sample-links"><a className="home-text-link" href="/cbse/grade-10/ch-1/mcq">Class 10 <span aria-hidden="true">→</span></a><a className="home-text-link" href="/cbse/grade-12/ch-1/mcq">Class 12 <span aria-hidden="true">→</span></a></div></article>
              <article id="basics"><h3>Maths Basics</h3><p>Build confidence with stories and guided lessons.</p><a className="home-text-link" href="/maths-basics">Explore the basics <span aria-hidden="true">→</span></a></article>
            </div>
          </div>
        </section>

        <HomepagePackages />

        <section id="how-it-works" className="home-how-band" aria-labelledby="how-title">
          <div className="home-container home-section">
            <h2 id="how-title">How it works</h2>
            <ol className="home-steps">
              <li><span className="home-step-number" aria-hidden="true">1</span><h3>Study the notes</h3><p>Understand the ideas with clear explanations and worked examples.</p></li>
              <li><span className="home-step-number" aria-hidden="true">2</span><h3>Attempt the paper</h3><p>Practise exam-style questions and show your working.</p></li>
              <li><span className="home-step-number" aria-hidden="true">3</span><h3>Get it marked</h3><p>Scan and upload your answers. Our teachers mark them and send feedback.</p></li>
            </ol>
          </div>
        </section>

        <section id="contact" className="home-section home-container" aria-labelledby="contact-title">
          <div className="home-help-box">
            <div><h2 id="contact-title">Need help choosing?</h2><p>Tell us your child&apos;s class and the topics they find hard. We reply within one working day.</p></div>
            <div className="home-actions"><a className="home-button home-button-orange" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">WhatsApp +91 93539 28169</a><a className="home-button home-button-outline" href="/contact">Contact us</a></div>
          </div>
        </section>
      </main>

      <footer className="home-footer home-container">
        <p>Run by professional mathematicians · Bengaluru · © 2026 Ramavana Mathematical Center</p>
        <nav aria-label="Footer navigation"><a href="/about">About</a><a href="/contact">Contact</a><a href="/puzzles-and-facts">Puzzles and Facts</a><a href="/careers">Careers</a><a href="/terms">Terms</a><a href="/privacy-policy">Privacy</a><a href="/privacy-policy#privacy-choices">Privacy choices</a></nav>
      </footer>
    </div>
  );
}

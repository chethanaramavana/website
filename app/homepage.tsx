'use client';

import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import WeeklyProblemBoard from './weekly-problem';
import HomepagePackages from './homepage-packages';
import Brand, { SiteFooter } from './brand';
import './homepage.css';
import { siteContact } from '@/lib/site-contact';


// Public WhatsApp group for updates. It shows at the top of the home page and in the contact section.
const whatsAppGroupUrl = siteContact.group;
const whatsAppUrl = 'https://wa.me/919353928169?text=' + encodeURIComponent('Hello Ramavana Mathematical Center, I would like to know more about maths practice for my child.');

export default function Homepage({ signedIn = false }: { signedIn?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="identity-home">
      <a className="rmc-skip" href="#main-content">Skip to content</a>
      <div className="rmc-group-bar" role="region" aria-label="WhatsApp group">
        <p>Maths practice, exam tips and new learning materials.</p>
        <a href={whatsAppGroupUrl} target="_blank" rel="noopener noreferrer">Join our WhatsApp group</a>
      </div>
      <header className="rmc-header rmc-container">
        <Brand />
        <button className="rmc-menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="homepage-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav id="homepage-nav" className={`rmc-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation" onClick={event => { if ((event.target as HTMLElement).closest('a')) setMenuOpen(false); }}>
          <a href="#basics">Maths Basics</a><a href="#syllabus">School maths</a><a href="/free-notes">Free Notes</a><a href="#packages">Exam packages</a>
          <details className="rmc-more-nav" onKeyDown={event => { if (event.key === 'Escape') event.currentTarget.open = false; }}>
            <summary>More<ChevronDown aria-hidden="true" /></summary>
            <div><a href="/sample-learning">Sample lessons</a><a href="/previous-papers">Past papers</a><a href="/maths-around-us">Maths Around Us</a><a href="/about">About us</a><a href="/careers">Careers</a><a href="/contact">Contact</a></div>
          </details>
          <a className="rmc-button rmc-button-outline rmc-login" href="/student">{signedIn ? 'My learning' : 'Log in'}</a>
        </nav>
      </header>

      <main id="main-content" className="rmc-container rmc-home-short">
        <section className="rmc-hero" aria-labelledby="homepage-title">
          <h1 id="homepage-title">Board exams are near. Know where your child will lose <span className="rmc-highlight">marks.</span></h1>
          <p className="rmc-intro">Exam-style practice and teacher feedback help your child prepare.</p>
          <div className="rmc-actions"><a className="rmc-button" href="#syllabus">Choose your class</a><a className="rmc-button rmc-button-outline" href="/cbse/grade-10/ch-1/mcq">Try a free test</a></div>
        </section>

        <section id="syllabus" className="rmc-class-picker" aria-labelledby="syllabus-title">
          <h2 id="syllabus-title">Choose your class</h2>
          <div className="rmc-class-boards">
            <div><h3>CBSE</h3><div className="rmc-class-buttons">{[6,7,8,9,10,11,12].map(grade => <a key={grade} href={`/cbse/grade-${grade}`} aria-label={`CBSE Class ${grade}`}>Class {grade}</a>)}</div></div>
            <div><h3>ICSE</h3><div className="rmc-class-buttons">{[6,7,10].map(grade => <a key={grade} href={`/icse/grade-${grade}`} aria-label={`ICSE Class ${grade}`}>Class {grade}</a>)}</div></div>
          </div>
          <a className="rmc-text-link rmc-past-papers" href="/previous-papers">Past papers</a>
        </section>

        <section className="rmc-start-free" aria-labelledby="start-free-title">
          <h2 id="start-free-title">Start free</h2>
          <div className="rmc-free-cards">
            <article><h3><a href="/free-notes">Free notes</a></h3><p>14 complete chapters. No sign-in needed.</p></article>
            <article><h3>Free sample test</h3><p>30 MCQs with worked solutions.</p><div className="rmc-sample-classes"><a href="/cbse/grade-10/ch-1/mcq">Class 10</a><a href="/cbse/grade-12/ch-1/mcq">Class 12</a></div></article>
            <article id="basics"><h3><a href="/maths-basics">Maths Basics</a></h3><p>Build confidence with guided lessons.</p></article>
          </div>
        </section>

        <HomepagePackages />

        <section className="rmc-how-short" aria-labelledby="how-title">
          <h2 id="how-title">How it works</h2>
          <ol><li>Study the notes.</li><li>Attempt the paper.</li><li>Upload your answers and get them marked.</li></ol>
        </section>

        <WeeklyProblemBoard compact />

        <section id="contact" className="rmc-help-strip" aria-labelledby="contact-title">
          <div><h2 id="contact-title">Need help choosing?</h2><p>Tell us your child’s class.</p></div>
          <div><a className="rmc-button rmc-button-outline" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a><a className="rmc-button rmc-button-outline" href="/contact">Contact</a></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

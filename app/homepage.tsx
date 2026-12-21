'use client';

import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import WeeklyProblemBoard from './weekly-problem';
import { MathsBasicsFeature, ParentValueSection } from './homepage-learning';
import HomepageConcepts from './homepage-concepts';
import HomepagePackages from './homepage-packages';
import Brand, { SiteFooter } from './brand';
import './maths-around-us/nature.css';
import './sample-learning/sample-learning.css';
import './homepage.css';
import { natureStories } from '@/lib/nature-stories';
import { siteContact } from '@/lib/site-contact';

const latestNatureStory = natureStories[natureStories.length - 1];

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

      <main id="main-content" className="rmc-container">
        <section className="rmc-hero" aria-labelledby="homepage-title">
          <div className="rmc-hero-copy">
            <p className="rmc-authority">Run by professional mathematicians.</p>
            <h1 id="homepage-title">Board exams are near.<br />Know where your child will lose <span className="rmc-highlight">marks.</span></h1>
            <p className="rmc-intro">Your child writes exam-style papers for CBSE and ICSE. MCQ marks come at once, with worked solutions. A teacher marks the written answers and writes feedback.</p>
            <div className="rmc-actions"><a className="rmc-button" href="#basics">Explore Maths Basics</a><a className="rmc-text-link" href="#syllabus">Find your school syllabus</a></div>
            <p className="rmc-curriculum-note">For CBSE and ICSE students, Classes 5 to 12.</p>
          </div>
          <HomepageConcepts />
        </section>

        <div className="rmc-start-grid">
          <MathsBasicsFeature />
        <section id="syllabus" className="rmc-syllabus" aria-labelledby="syllabus-title">
          <div className="rmc-section-heading"><p className="rmc-eyebrow">Follow your school syllabus</p><h2 id="syllabus-title">School maths</h2><p>Find chapter notes, MCQ tests and written practice papers.</p></div>
          <div id="study-library" className="rmc-board-grid">
            <a href="/cbse" className="rmc-board-card"><div className="rmc-board-copy"><h3>CBSE</h3><p>Classes 6–12</p><span className="rmc-card-action">Choose your class</span></div><BoardFigure kind="triangle" /></a>
            <a href="/icse" className="rmc-board-card"><div className="rmc-board-copy"><h3>ICSE</h3><p>Classes 6, 7 and 10</p><span className="rmc-card-action">Choose your class</span></div><BoardFigure kind="fraction" /></a>
          </div>
          <a className="rmc-text-link rmc-past-papers" href="/previous-papers">Looking for past papers?</a>
        </section>
        </div>

        <section className="rmc-new-section" aria-labelledby="new-learning-title">
          <div><span className="rmc-new-badge">New</span><h2 id="new-learning-title">Try a sample before you begin</h2><p>Explore a lesson, or try one of our two free 30-question sample tests.</p></div>
          <div className="rmc-sample-links"><a href="/sample-learning"><strong>Sample lessons</strong><span>Fractions, percentages and equations</span></a><a href="/cbse/grade-10/ch-1/mcq"><strong>Class 10 sample MCQ test</strong><span>CBSE · Real Numbers</span></a><a href="/cbse/grade-12/ch-1/mcq"><strong>Class 12 sample MCQ test</strong><span>CBSE · Relations and Functions</span></a></div>
        </section>

        <HomepagePackages />
        <details className="rmc-how-it-works"><summary>How notes, tests and teacher marking work<ChevronDown aria-hidden="true" /></summary><ParentValueSection /></details>
        <div className="rmc-explore-heading"><h2>Make time for a little curiosity</h2><p>A weekly problem and a story about the maths around us.</p></div>
        <WeeklyProblemBoard />

        <a className="nature-home-card" href={latestNatureStory.href}><img src={latestNatureStory.poster} width="1080" height="1500" alt={latestNatureStory.title} loading="lazy"/><div><p className="rmc-eyebrow">Maths Around Us · No. {latestNatureStory.number}</p><h2>{latestNatureStory.title}</h2><p>{latestNatureStory.description}</p><strong>Discover the story →</strong></div></a>


        <section id="contact" className="rmc-help-strip" aria-labelledby="contact-title">
          <div><h2 id="contact-title">Need help choosing?</h2><p>Tell us your child's class and the topics they find difficult.</p></div>
          <div><a className="rmc-button rmc-button-outline" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a><a className="rmc-text-link" href="/contact">Contact and visit us</a></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function BoardFigure({ kind }: { kind: 'triangle' | 'fraction' }) {
  return <svg className="rmc-board-figure" viewBox="0 0 180 156" role="img" aria-label={kind === 'triangle' ? 'A right triangle with its perpendicular sides marked' : 'A circle divided into four equal parts, with one quarter shaded'}><defs><pattern id={`board-grid-${kind}`} width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="1" fill="#C9D2DF" /></pattern></defs><rect width="180" height="156" fill={`url(#board-grid-${kind})`} />{kind === 'triangle' ? <g stroke="#011E47" strokeWidth="2" fill="none"><path d="M30 120V30L150 120Z" fill="#F4E0AE" fillOpacity=".55"/><path d="M30 103H47V120"/><path d="M30 120L150 120" stroke="#D9A231" strokeWidth="3"/><circle cx="30" cy="30" r="3" fill="#011E47"/><circle cx="150" cy="120" r="3" fill="#011E47"/></g> : <g stroke="#011E47" strokeWidth="2" fill="none"><path d="M90 78V24A54 54 0 0 1 144 78Z" fill="#D9A231" stroke="none"/><circle cx="90" cy="78" r="54"/><path d="M36 78H144M90 24V132"/><circle cx="90" cy="78" r="3" fill="#011E47"/></g>}</svg>;
}

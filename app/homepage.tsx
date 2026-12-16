'use client';

import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import WeeklyProblemBoard from './weekly-problem';
import { MathsBasicsFeature, ParentValueSection } from './homepage-learning';
import HomepageConcepts from './homepage-concepts';
import HomepagePackages from './homepage-packages';
import Brand, { SiteFooter } from './brand';
import './maths-around-us/nature.css';
import './sample-learning/sample-learning.css';
import { natureStories } from '@/lib/nature-stories';
import { siteContact } from '@/lib/site-contact';

const latestNatureStory = natureStories[natureStories.length - 1];

// Paste the public Telegram channel link here (for example 'https://t.me/ramavanamath'). The button stays hidden while this is empty.
const telegramChannelUrl = '';
// Public WhatsApp group for updates. It shows at the top of the home page and in the contact section.
const whatsAppGroupUrl = siteContact.group;
const whatsAppUrl = 'https://wa.me/919353928169?text=' + encodeURIComponent('Hello Ramavana Mathematical Center, I would like to know more about maths practice for my child.');

export default function Homepage({ signedIn = false }: { signedIn?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="identity-home">
      <a className="rmc-skip" href="#main-content">Skip to content</a>
      <div className="rmc-group-bar" role="region" aria-label="WhatsApp group">
        <p><strong>Exams are near.</strong> <span>Join our free WhatsApp group for updates and exam tips.</span></p>
        <a href={whatsAppGroupUrl} target="_blank" rel="noopener noreferrer">Join the group<ArrowUpRight aria-hidden="true" /></a>
      </div>
      <header className="rmc-header rmc-container">
        <Brand />
        <button className="rmc-menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="homepage-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav id="homepage-nav" className={`rmc-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation" onClick={() => setMenuOpen(false)}>
          <a href="/sample-learning">Sample lessons</a><a href="#packages">Packages</a><a href="#syllabus">Syllabus</a><a href="/maths-basics">Maths Basics</a><a href="/previous-papers">Past papers</a><a href="/careers">Careers</a><a href="/about">About</a><a href="/contact">Contact</a>
          <a className="rmc-button rmc-button-outline rmc-login" href="/student">{signedIn ? 'My learning' : 'Log in'}<ArrowUpRight aria-hidden="true" /></a>
        </nav>
      </header>

      <main id="main-content" className="rmc-container">
        <section className="rmc-hero" aria-labelledby="homepage-title">
          <div className="rmc-hero-copy">
            <p className="rmc-authority">Run by professional mathematicians.</p>
            <h1 id="homepage-title">Board exams are near.<br />Know where your child will lose <span className="rmc-highlight">marks.</span></h1>
            <p className="rmc-intro">Your child writes exam-style papers for CBSE and ICSE. MCQ marks come at once, with worked solutions. A teacher marks the written answers and writes feedback.</p>
            <div className="rmc-actions"><a className="rmc-button" href="#packages">See the exam packages<ArrowDown aria-hidden="true" /></a><a className="rmc-text-link" href="/cbse/grade-10/ch-1/mcq">Try a free MCQ test<ArrowUpRight aria-hidden="true" /></a></div>
            <p className="rmc-curriculum-note">For CBSE and ICSE students, Classes 5 to 12.</p>
          </div>
          <HomepageConcepts />
        </section>

        <section id="syllabus" className="rmc-syllabus" aria-labelledby="syllabus-title">
          <div className="rmc-section-heading"><h2 id="syllabus-title">Choose your board</h2></div>
          <div id="study-library" className="rmc-board-grid">
            <a href="/cbse" className="rmc-board-card"><div className="rmc-board-copy"><span className="rmc-eyebrow">Grades 6–12</span><h3>CBSE</h3><p>Chapter notes, worked examples<br />{' '}and exam-style practice papers.</p><span className="rmc-card-action">Explore CBSE<ArrowRight aria-hidden="true" /></span></div><BoardFigure kind="triangle" /></a>
            <a href="/icse" className="rmc-board-card"><div className="rmc-board-copy"><span className="rmc-eyebrow">Grades 6 &amp; 10</span><h3>ICSE</h3><p>Chapter notes, worked examples<br />{' '}and practice papers.</p><span className="rmc-card-action">Explore ICSE<ArrowRight aria-hidden="true" /></span></div><BoardFigure kind="fraction" /></a>
          </div>
          <p className="rmc-coming">IGCSE is on the way. CBSE and ICSE are ready to explore.</p>
        </section>

        <HomepagePackages />
        <ParentValueSection />


        <section className="sample-home-feature" aria-labelledby="sample-lessons-title">
          <h2 id="sample-lessons-title">Try a maths lesson</h2>
          <p>Learn fractions, percentages and equations with pictures, worked examples and practice answers. Read these sample lessons free, without signing in.</p>
          <a className="rmc-button" href="/sample-learning">Explore sample lessons</a>
        </section>

        <MathsBasicsFeature />

        <WeeklyProblemBoard />

        <a className="nature-home-card" href={latestNatureStory.href}><img src={latestNatureStory.poster} width="1080" height="1500" alt={latestNatureStory.title} loading="lazy"/><div><p className="rmc-eyebrow">Maths Around Us · No. {latestNatureStory.number}</p><h2>{latestNatureStory.title}</h2><p>{latestNatureStory.description}</p><strong>Discover the story →</strong></div></a>


        <section id="contact" className="rmc-contact" aria-labelledby="contact-title"><div><p className="rmc-eyebrow">Online, and here in Bengaluru</p><h2 id="contact-title">A place for questions.</h2><p>Visit us near Sobha Daffodil, Haralur,<br />HSR Layout, Bengaluru 560102.</p><a className="rmc-text-link" href="https://www.google.com/maps/search/?api=1&query=Ramavana+Mathematical+Centre+Haralur+Bengaluru" target="_blank" rel="noopener noreferrer">Find us on the map<ArrowUpRight aria-hidden="true" /></a></div><div className="rmc-contact-details"><h3>Let’s talk maths.</h3><p>For classes, learning materials or help<br />with your account, get in touch.</p><a href="tel:+919353928169">+91 93539 28169</a><a href="mailto:chethanamanasa21@gmail.com">chethanamanasa21@gmail.com</a><div className="rmc-chat-actions"><a className="rmc-chat-button rmc-chat-group" href={whatsAppGroupUrl} target="_blank" rel="noopener noreferrer">Join our WhatsApp group</a><a className="rmc-chat-button rmc-chat-whatsapp" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">Say hello on WhatsApp</a>{telegramChannelUrl && <a className="rmc-chat-button rmc-chat-telegram" href={telegramChannelUrl} target="_blank" rel="noopener noreferrer">Join the free Telegram channel</a>}</div>{telegramChannelUrl && <p className="rmc-chat-note">New question papers and weekly problems arrive first on Telegram.</p>}</div></section>
      </main>
      <SiteFooter />
    </div>
  );
}

function BoardFigure({ kind }: { kind: 'triangle' | 'fraction' }) {
  return <svg className="rmc-board-figure" viewBox="0 0 180 156" role="img" aria-label={kind === 'triangle' ? 'A right triangle with its perpendicular sides marked' : 'A circle divided into four equal parts, with one quarter shaded'}><defs><pattern id={`board-grid-${kind}`} width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="1" fill="#C9D2DF" /></pattern></defs><rect width="180" height="156" fill={`url(#board-grid-${kind})`} />{kind === 'triangle' ? <g stroke="#011E47" strokeWidth="2" fill="none"><path d="M30 120V30L150 120Z" fill="#F4E0AE" fillOpacity=".55"/><path d="M30 103H47V120"/><path d="M30 120L150 120" stroke="#D9A231" strokeWidth="3"/><circle cx="30" cy="30" r="3" fill="#011E47"/><circle cx="150" cy="120" r="3" fill="#011E47"/></g> : <g stroke="#011E47" strokeWidth="2" fill="none"><path d="M90 78V24A54 54 0 0 1 144 78Z" fill="#D9A231" stroke="none"/><circle cx="90" cy="78" r="54"/><path d="M36 78H144M90 24V132"/><circle cx="90" cy="78" r="3" fill="#011E47"/></g>}</svg>;
}

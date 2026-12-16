import type { Metadata } from 'next';
import LearningHeader from '../learning-header';
import { SiteFooter } from '../brand';
import { siteContact } from '@/lib/site-contact';
import '../information.css';

export const metadata: Metadata = {
  title: 'About Ramavana Mathematical Center',
  description: 'Meet Ramavana Mathematical Center, a mathematics learning centre run by professional mathematicians in HSR Layout, Bengaluru, for Grades 5 to 12.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return <div className="identity-learning"><LearningHeader />
    <main className="rmc-information rmc-container"><article>
      <header><h1>About Ramavana Mathematical Center</h1>
        <p className="rmc-information-lead">Ramavana Mathematical Center is a mathematics learning centre in HSR Layout, Bengaluru. The centre is run by professional mathematicians. We teach mathematics to students from Grade 5 to Grade 12.</p>
      </header>
      <section><h2>What we teach</h2><p>We cover the CBSE and ICSE syllabus for Grades 5 to 12. For Grades 11 and 12, we also prepare students for JEE Main and JEE Advanced. Our material follows the board textbooks and the board exam pattern.</p></section>
      <section><h2>What you find on this website</h2><ul>
        <li><a href="/sample-learning">Free sample lessons</a> that explain a topic step by step, with worked examples.</li>
        <li>Chapter notes that list the formulas first and then solve problems line by line.</li>
        <li>MCQ tests of 30 questions for each chapter, with automatic marks and worked solutions. For written papers, students scan and upload their answer sheets for teacher evaluation.</li>
        <li>Chapter practice papers and full sample papers in the board exam pattern.</li>
        <li>A <a href="/problems">weekly maths problem</a>, with earlier problems kept on the site.</li>
        <li>Complete packages for <a href="/cbse/grade-10/complete-package">CBSE Grade 10</a>, <a href="/cbse/grade-12/board-package">CBSE Grade 12</a> and <a href="/icse/grade-10/complete-package">ICSE Grade 10</a>.</li>
      </ul></section>
      <section><h2>How we teach</h2><p>We believe that a student learns mathematics by solving problems, not only by reading. Each chapter starts with the key ideas and formulas. Then the student solves exam-style questions of increasing difficulty. Our practice papers contain different questions, not the same question with new numbers. Written answer papers are checked by our teachers.</p></section>
      <section><h2>Who we help</h2><ul>
        <li>Students who find mathematics difficult and need clear explanations.</li>
        <li>Students who want to score high marks in board exams.</li>
        <li>Students who prepare for JEE and olympiads.</li>
        <li>Parents who want regular practice and honest feedback for their child.</li>
      </ul></section>
      <section><h2>Offline tutoring</h2><p>We also receive requests for home and offline tutoring in Bengaluru. Tutors who want to take such requests can contact us through the <a href="/contact">Contact page</a>.</p></section>
      <section><h2>Contact us</h2><p>Visit our <a href="/contact">Contact page</a>, or <a href={siteContact.whatsapp}>message us on WhatsApp at {siteContact.phone}</a>.</p></section>
    </article></main><SiteFooter /></div>;
}

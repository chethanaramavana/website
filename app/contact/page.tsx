import type { Metadata } from 'next';
import LearningHeader from '../learning-header';
import { SiteFooter } from '../brand';
import { siteContact } from '@/lib/site-contact';
import '../information.css';

export const metadata: Metadata = {
  title: 'Contact Ramavana Mathematical Center',
  description: 'Contact Ramavana Mathematical Center in HSR Layout, Bengaluru for maths notes, tests, packages, payment support, home tutoring and teaching enquiries.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return <div className="identity-learning"><LearningHeader />
    <main className="rmc-information rmc-container"><article>
      <header><h1>Contact Us</h1><p className="rmc-information-lead">We are happy to answer questions from students, parents and teachers. We usually reply within one working day.</p></header>
      <section aria-label="Contact details"><dl className="rmc-contact-list">
        <div><dt>Phone and WhatsApp</dt><dd><a href={siteContact.tel}>{siteContact.phone}</a><span className="rmc-contact-separator"> · </span><a href={siteContact.whatsapp}>Message on WhatsApp</a></dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${siteContact.email}`}>{siteContact.email}</a></dd></div>
        <div><dt>Location</dt><dd><a href={siteContact.maps} target="_blank" rel="noopener noreferrer">HSR Layout, Bengaluru, Karnataka, India</a></dd></div>
        <div><dt>Hours</dt><dd>Monday to Saturday, 9:00 am to 8:00 pm</dd></div>
      </dl></section>
      <section><h2>Join our community</h2><p>Join our free WhatsApp community for students and parents from Grade 5 to Grade 12.</p><p><a className="rmc-button" href={siteContact.group} target="_blank" rel="noopener noreferrer">Join our WhatsApp community</a></p></section>
      <section><h2>You can contact us about</h2><ul>
        <li>Our notes, tests, papers and packages</li>
        <li>A problem with payment or access to a paid paper</li>
        <li>Offline or home tutoring in Bengaluru</li>
        <li>Teaching with us: tutors who want to take tutoring requests</li>
      </ul></section>
      <p>Before you write, you can also read our <a href="/terms">Terms</a> and <a href="/privacy-policy">Privacy Policy</a>.</p>
    </article></main><SiteFooter /></div>;
}

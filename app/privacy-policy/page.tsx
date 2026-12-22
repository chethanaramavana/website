import type { Metadata } from 'next';
import Link from 'next/link';
import LearningHeader from '../learning-header';
import { SiteFooter } from '../brand';
import PrivacyPreferences from '../privacy-preferences';

export const metadata: Metadata = {
  title: 'Privacy Policy | Ramavana Mathematical Center',
  description: 'How Ramavana Mathematical Center collects, uses and protects student and account information.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="identity-learning"><LearningHeader /><main className="legal-page-shell">
      <article className="legal-page-card">
        <p className="legal-page-kicker">Privacy and data protection</p>
        <h1>Privacy Policy</h1>
        <p className="legal-page-updated">Last updated: 22 December 2026</p>
        <p className="legal-page-intro">This policy explains what information Ramavana Mathematical Center collects through ramavanamath.com, why we use it, which service providers help us operate the website, and the choices available to students and parents.</p>

        <section>
          <h2>1. Who we are</h2>
          <p>Ramavana Mathematical Center provides online mathematics notes, chapter tests, answer-sheet review and teacher feedback. Questions about this policy or personal information can be sent to <a href="mailto:chethanamanasa21@gmail.com">chethanamanasa21@gmail.com</a> or raised by telephone at <a href="tel:+919353928169">+91 93539 28169</a>.</p>
        </section>

        <section>
          <h2>2. Information we collect</h2>
          <ul>
            <li><strong>Google account information:</strong> when a visitor chooses Google Login, we receive the Google account’s verified email address and a stable account identifier. We do not request access to Gmail, Google Drive, contacts or passwords.</li>
            <li><strong>Student and learning information:</strong> the student name entered for a test, selected answers, uploaded handwritten answer sheets or PDFs, test status, marks, teacher feedback, optional test-experience ratings and submission dates.</li>
            <li><strong>Purchase records:</strong> the chapter purchased, amount, Razorpay order or payment reference, payment status and date. Ramavana does not receive or store card numbers, UPI PINs, banking passwords or one-time passwords.</li>
            <li><strong>Learning activity:</strong> sign-in times and counts, the most recently viewed learning page on this website (page name, path and time), and which free or paid tests are opened, started or submitted, with the number of questions answered. Authorised teachers can view this activity to follow participation. Page tracking excludes URL query strings and fragments. A recent page check-in indicates that the page is active, not that the student is necessarily answering. We do not collect keystrokes, camera recordings or activity on other websites.</li>
            <li><strong>Essential technical information:</strong> secure login and anti-forgery cookies, and limited hosting or security logs needed to deliver the website, diagnose failures and prevent misuse.</li>
          </ul>
        </section>

        <section>
          <h2>3. How we use information</h2>
          <p>We use this information to create and protect a student account, remember purchased chapters, deliver tests, save and assess answers, display results and feedback, verify payments, answer support requests, maintain security and comply with applicable legal obligations. We do not sell personal information or use student answers for advertising.</p>
        </section>

        <section>
          <h2>4. Service providers and sharing</h2>
          <p>Information is shared only as needed to operate the service:</p>
          <ul>
            <li><strong>Google</strong> provides account authentication under Google’s own privacy terms.</li>
            <li><strong>Razorpay</strong> processes payments and returns payment status and transaction references.</li>
            <li><strong>OpenAI Sites</strong> hosts the website, database and uploaded answer files.</li>
            <li><strong>Authorised Ramavana teachers and support personnel</strong> may view submissions and account details to mark work and provide support.</li>
          </ul>
          <p>We may also disclose information when required by law, to protect students or the service, or during a lawful organisational transfer with appropriate safeguards.</p>
        </section>

        <section>
          <h2>5. Cookies and website analytics</h2>
          <p>With your optional permission, we collect first-party website statistics: page paths, visit times, referring website hostnames or simple campaign source labels, and broad device categories. Analytics do not store names, email addresses, IP addresses, test answers, URL parameters, fragments or full referring URLs. A random identifier in browser session storage is renewed daily and is separate from login and student records. It estimates browser-tab visitors, not identifiable people. These statistics are off by default and can be refused or withdrawn using Privacy choices below. No analytics cookies are used. We honour browser Do Not Track and Global Privacy Control signals. Analytics reports are restricted to authorised teachers. Events are kept for up to 90 days and older events are removed when new traffic is recorded.</p>
          <p>The website uses essential first-party cookies to complete Google Login, keep the account signed in and protect requests against forgery. These cookies are required for account, payment and test features.</p>
        </section>

        <section>
          <h2>6. Advertising</h2>
          <p>Advertising is currently off while we await AdSense approval and completion of the required consent setup. No Google ad-serving scripts, advertising cookies or ad requests are enabled on this website. The AdSense ownership-verification tag does not serve advertisements.</p>
          <p>If advertising is introduced later, third-party vendors, including Google, may use cookies to serve ads. We will use child age treatment on educational articles for our school-age audience, disable personalized advertising and remarketing, and keep Auto ads off. We do not ask students to disclose their age to receive these protections.</p>
          <p>Google&apos;s use of advertising cookies, including the DoubleClick cookie, lets Google and its partners serve ads to you based on your visits to this site and other sites on the internet.</p>
          <p>You can turn off personalized advertising in Google Ads Settings: <a href="https://adssettings.google.com">https://adssettings.google.com</a></p>
          <p>You can also turn off some third-party vendors&apos; cookies for personalized advertising at <a href="https://www.aboutads.info">https://www.aboutads.info</a></p>
          <p>Before any advertisements can load, a Google-certified consent management platform must be configured and tested. Non-personalized ads can still use cookies. We will require the relevant consent before loading advertising technologies, honour withdrawal and browser privacy signals, and keep ads off if consent is absent or the consent platform fails. A student clicking an optional statistics choice below cannot enable ads.</p>
          <p>For more information, read how Google uses data from sites that use its services: <a href="https://policies.google.com/technologies/partner-sites">https://policies.google.com/technologies/partner-sites</a></p>
          <p>Where consent is required, advertising technologies requiring it will remain off until consent is given. Advertising is limited to public teaching articles; sign-in pages, payment screens, student results, teacher areas and test-answer screens will remain free of third-party ads. We will not pass student names, email addresses, answers or marks to advertising services.</p>
        </section>

        <PrivacyPreferences />

        <section>
          <h2>7. Storage, security and retention</h2>
          <p>We use access controls, HTTPS, signed login sessions and restricted storage to protect information. No internet service can guarantee absolute security. Account, payment and learning records are retained for as long as they are needed to provide continuing chapter access, results and support, and for legitimate accounting, dispute-resolution, security or legal requirements. Information that is no longer required may be deleted or anonymised.</p>
        </section>

        <section>
          <h2>8. Students and parents</h2>
          <p>Students under 18 should use the service with the knowledge and supervision of a parent, guardian or school. A parent or guardian may contact us to review, correct or request deletion of a child’s information. Students below the applicable age of digital consent should not create an account or upload work without parent or guardian involvement.</p>
          <p>Student learning activity and educational records will not be used to build advertising profiles.</p>
        </section>

        <section>
          <h2>9. Your choices and rights</h2>
          <p>You may sign out at any time and may ask us to provide, correct or delete personal information associated with your account. You may also withdraw consent where consent is the basis for processing. Some purchase or transaction records may need to be retained where law requires it. To make a request, email us from the Google address connected to the account so that we can verify ownership.</p>
        </section>

        <section>
          <h2>10. Changes to this policy</h2>
          <p>We may update this policy when the website or legal requirements change. The revised date will be displayed at the top of this page. Material changes will be communicated through the website where appropriate.</p>
        </section>

        <footer className="legal-page-footer">
          <Link href="/terms">Read the Terms &amp; Conditions</Link>
          <a href="mailto:chethanamanasa21@gmail.com">Contact Ramavana</a>
        </footer>
      </article>
    </main><SiteFooter /></div>
  );
}

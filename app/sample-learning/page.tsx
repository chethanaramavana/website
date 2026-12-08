import type { Metadata } from 'next';
import LearningHeader from '../learning-header';
import { SiteFooter } from '../brand';
import { sampleLessons } from '@/lib/sample-lessons';
import './sample-learning.css';

export const metadata: Metadata = {
  title: 'Free Sample Maths Lessons | Ramavana',
  description: 'Read complete lessons on fractions, percentages and equations, with diagrams, worked examples and practice answers. No sign-in needed.',
  alternates: { canonical: '/sample-learning' },
};

export default function SampleLearning() {
  return (
    <div className="identity-learning">
      <LearningHeader />
      <main className="sample-main rmc-container">
        <header className="sample-intro">
          <h1>Try a maths lesson</h1>
          <p>Choose a topic, study the example and try the questions. These sample lessons are free to read without signing in.</p>
        </header>
        <div className="sample-cards">
          {sampleLessons.map(lesson => (
            <a className="sample-card" key={lesson.slug} href={`/sample-learning/${lesson.slug}`}>
              <span className="sample-level">{lesson.level}</span>
              <h2>{lesson.title}</h2>
              <p>{lesson.summary}</p>
              <strong>Read the lesson</strong>
            </a>
          ))}
        </div>
        <p>For more visual maths stories, visit <a href="/maths-around-us">Maths Around Us</a>.</p>
      </main>
      <SiteFooter />
    </div>
  );
}

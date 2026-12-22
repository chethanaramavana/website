import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LearningHeader from '../../learning-header';
import { SiteFooter } from '../../brand';
import MathText from '../../notes/math-text';
import { sampleLessons } from '@/lib/sample-lessons';
import { sampleLessonAdditions } from '@/lib/sample-lesson-additions';
import LessonPicture from '../lesson-picture';
import '../sample-learning.css';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lesson = sampleLessons.find(item => item.slug === slug);
  if (!lesson) return {};
  return {
    title: `${lesson.title} | Ramavana Maths Lessons`,
    description: lesson.summary,
    alternates: { canonical: `/sample-learning/${lesson.slug}` },
  };
}

export default async function SampleLessonPage({ params }: Props) {
  const { slug } = await params;
  const lesson = sampleLessons.find(item => item.slug === slug);
  if (!lesson) notFound();
  const extra = sampleLessonAdditions[lesson.slug];

  return (
    <div className="identity-learning">
      <LearningHeader />
      <main className="sample-main rmc-container">
        <article className="sample-article">
          <a href="/sample-learning">All sample lessons</a>
          <header className="sample-intro">
            <p className="sample-level">{lesson.level} · Free sample lesson</p>
            <h1>{lesson.title}</h1>
            <p>{lesson.introduction}</p>
          </header>
          <LessonPicture slug={lesson.slug} />
          {lesson.explanation.map(section => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}><MathText>{paragraph}</MathText></p>)}
            </section>
          ))}
          <section className="sample-example">
            <h2>Worked example</h2>
            <p><MathText>{lesson.example.question}</MathText></p>
            <ol>{lesson.example.steps.map(step => <li key={step}><MathText>{step}</MathText></li>)}</ol>
            <p><strong><MathText>{lesson.example.answer}</MathText></strong></p>
            <p><MathText>{lesson.example.check}</MathText></p>
          </section>
          <section>
            <h2>{extra.title}</h2>{extra.paragraphs.map(paragraph=><p key={paragraph}><MathText>{paragraph}</MathText></p>)}
          </section>
          {extra.examples.map((example,i)=><section className="sample-example" key={example.question}><h2>Worked example {i+2}</h2><p><MathText>{example.question}</MathText></p><ol>{example.steps.map(step=><li key={step}><MathText>{step}</MathText></li>)}</ol><p><strong><MathText>{example.answer}</MathText></strong></p><p><MathText>{example.check}</MathText></p></section>)}
          <section>
            <h2>Common mistakes</h2><h3>{lesson.mistake.title}</h3>
            <p><MathText>{lesson.mistake.text}</MathText></p>
            <ul>{extra.mistakes.map(mistake=><li key={mistake}>{mistake}</li>)}</ul>
          </section>
          <section>
            <h2>Try it yourself</h2>
            <ol>{lesson.practice.map(item => (
              <li key={item.question}>
                <p><MathText>{item.question}</MathText></p>
                <details className="sample-answers">
                  <summary>Show the answer and steps</summary>
                  <p><MathText>{item.answer}</MathText></p>
                </details>
              </li>
            ))}</ol>
          </section>
          <section>
            <h2>Keep learning</h2>
            <p><a href="/sample-learning">Choose another free sample lesson</a> or <a href="/#syllabus">find your board and grade</a> for the full chapter materials.</p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

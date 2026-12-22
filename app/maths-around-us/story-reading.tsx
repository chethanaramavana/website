import { natureStoryReading } from '@/lib/nature-story-reading';
import MathText from '@/app/notes/math-text';
export default function StoryReading({number}:{number:number}) {
  const reading=natureStoryReading[number];
  return <div className="nature-reading">{reading.sections.map(section=><section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}><MathText>{paragraph}</MathText></p>)}</section>)}{reading.examples.map(example=><section className="nature-investigation" key={example.title}><h2>{example.title}</h2>{example.paragraphs.map(paragraph=><p key={paragraph}><MathText>{paragraph}</MathText></p>)}</section>)}<section><h2>Common mistakes</h2><ul>{reading.mistakes.map(mistake=><li key={mistake}>{mistake}</li>)}</ul></section></div>;
}

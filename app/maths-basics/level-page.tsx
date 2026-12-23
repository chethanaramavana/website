import { hasGrade10Package } from '@/lib/grade10-package-access';
import { notFound } from 'next/navigation';
import { getGoogleUser, googleSignInPath } from '@/app/google-auth';
import { getDatabase, isAdmin } from '@/lib/server';
import { hasBasicsPackage } from '@/lib/basics-access';
import { getBasicsCourse, getBasicsProduct, basicsLevelPath, isFreeBasicsSample } from '@/lib/basics-catalog';
import topics from '@/lib/math-basics-content.json';
import type { BasicsTopic } from '@/lib/basics-types';
import Checkout from '@/app/cbse/grade-12/integrals/checkout';
import FirstTopic from './first-topic';

export default async function LevelPage({ slug, courseId='foundations' }: { slug:string; courseId?:string; preview?:boolean }) {
  const course=getBasicsCourse(courseId); if(!course)notFound();
  const levelIndex=(course.topics as readonly string[]).indexOf(slug);
  const topic=topics.find(t=>t.slug===slug) as BasicsTopic|undefined;
  if(levelIndex<0||!topic)notFound();
  const user=await getGoogleUser(), path=basicsLevelPath(courseId,slug);
  const free=levelIndex===0||isFreeBasicsSample(courseId,slug);
  const next=topics.find(t=>t.slug===course.topics[levelIndex+1]);
  const lesson=(userId:string,teacherMode=false)=><FirstTopic key={`${courseId}-${slug}`} teacherMode={teacherMode} topic={topic} courseId={courseId} userId={userId} level={levelIndex+1} next={next?{slug:next.slug,title:next.title}:null}/>;
  if(!user&&free)return lesson('');
  try {
    const teacher=!!user&&isAdmin(user);
    const included=!!user&&courseId==='grade-10'&&await hasGrade10Package(user);
    if(!free&&!teacher&&!included&&(!user||!await hasBasicsPackage(user,course.tier))) {
      const base=!!user&&await hasBasicsPackage(user);
      const product=getBasicsProduct(course.tier==='base'?'maths-basics-5-8':base?'maths-basics-9-10':'maths-basics-all')!;
      return <section className="basics-entry"><a href={`/maths-basics/${courseId}`}>← All levels</a><p className="basics-label">{course.title} · Level {levelIndex+1}</p><h1>{topic.title}</h1><p>Explore this level in {product.title}.</p><ul>{topic.concepts.map(c=><li key={c.title}>{c.title}</li>)}</ul><p className="basics-price">₹{product.amount/100}</p>{user?<Checkout id={product.id} amount={product.amount} title={product.title} name={user.displayName} email={user.email}/>:<a className="basics-button" href={googleSignInPath(path)}>Sign in to buy — ₹{product.amount/100}</a>}<p><a href={basicsLevelPath(courseId,course.topics[0])}>Try the free first level</a></p></section>;
    }
    if(!user)return null;
    await getDatabase().prepare('SELECT revision FROM basics_progress WHERE user_id=? AND topic_slug=?').bind(user.userId,slug).first();
    return <>{teacher&&<p className="basics-label">Teacher mode · Open any concept or test and solve the questions.</p>}{lesson(user.userId,teacher)}</>;
  } catch {
    return <section><h1>Your progress is temporarily unavailable</h1><p>Please reload this page before continuing or paying. Your saved work has not been reset.</p></section>;
  }
}

import { permanentRedirect } from 'next/navigation';

/** Old address: the Class 10 MCQ list moved to /cbse/grade-10/mcq. */
export default function Page() { permanentRedirect('/cbse/grade-10/mcq'); }

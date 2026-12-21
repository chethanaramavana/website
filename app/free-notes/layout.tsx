import LearningHeader from '@/app/learning-header';
import { SiteFooter } from '@/app/brand';
import './free-notes.css';

export default function FreeNotesLayout({ children }: { children: React.ReactNode }) {
  return <div className="identity-learning free-notes"><LearningHeader />{children}<SiteFooter /></div>;
}

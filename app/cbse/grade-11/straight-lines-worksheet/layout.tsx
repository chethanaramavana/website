import LearningHeader from '@/app/learning-header';
import { SiteFooter } from '@/app/brand';

export default function WorksheetLayout({ children }: { children: React.ReactNode }) {
  return <div className="identity-learning"><LearningHeader />{children}<SiteFooter /></div>;
}

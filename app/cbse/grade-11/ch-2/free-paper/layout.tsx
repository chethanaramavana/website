import LearningHeader from '@/app/learning-header';
import { SiteFooter } from '@/app/brand';
import { getGoogleUser } from '@/app/google-auth';

export default async function PaperLayout({ children }: { children: React.ReactNode }) {
  return <div className="identity-learning"><LearningHeader signedIn={!!await getGoogleUser()} />{children}<SiteFooter /></div>;
}

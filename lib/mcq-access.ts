import { getDatabase, isAdmin, type RequestUser } from '@/lib/server';
import { quizId, isFreeSampleQuiz, type QuizBoard } from '@/lib/free-quizzes/catalog';
import { hasGrade10Package } from './grade10-package-access';
import { hasGrade12Package } from './grade12-package-access';
import { hasIcse10Package } from './icse10-package-access';
export async function hasMcqAccess(user:RequestUser, chapter:number, grade=10, board:QuizBoard='CBSE') {
  if (isAdmin(user)) return true;
  if (isFreeSampleQuiz(chapter, grade, board)) return true;
  if (board === 'CBSE' && grade === 10 && await hasGrade10Package(user)) return true;
  if (board === 'CBSE' && grade === 12 && await hasGrade12Package(user)) return true;
  if (board === 'ICSE' && grade === 10 && await hasIcse10Package(user)) return true;
  const paid = await getDatabase().prepare("SELECT id FROM payment_requests WHERE user_id = ? AND paper_id = ? AND amount_paise > 0 AND status = 'approved' LIMIT 1").bind(user.userId,quizId(chapter,grade,board)).first();
  return Boolean(paid);
}

import { getDatabase, type RequestUser } from '@/lib/server';
import { ICSE10_PACKAGE, icse10PackageOnSale } from './icse10-package';
import { paperDefinitionsById } from './papers';
import { quizInfo } from './free-quizzes/catalog';

/** ICSE Grade 10 written papers: chapter Papers 01 and 02 and the full sample papers. */
export function isIcse10Paper(id: string) {
  const p = paperDefinitionsById[id];
  return !!p && p.board === 'ICSE' && p.grade === 10;
}
/** Every paid item that the ICSE Grade 10 package unlocks. */
export function isIcse10PackageTest(id: string) {
  const q = quizInfo(id);
  return isIcse10Paper(id) || (!!q && q.board === 'ICSE' && q.grade === 10);
}
export async function hasIcse10Package(user: RequestUser, now = Date.now()) {
  if (!icse10PackageOnSale(now)) return false;
  return !!await getDatabase().prepare("SELECT id FROM payment_requests WHERE user_id=? AND paper_id=? AND status='approved' AND amount_paise IN (?, ?) LIMIT 1")
    .bind(user.userId, ICSE10_PACKAGE.id, ICSE10_PACKAGE.amount, ICSE10_PACKAGE.previousAmount).first();
}

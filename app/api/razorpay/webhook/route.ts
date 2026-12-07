import { ICSE10_PACKAGE } from '@/lib/icse10-package';
import { GRADE10_PACKAGE } from '@/lib/grade10-package';
import { GRADE12_PACKAGE } from '@/lib/grade12-package';
import { JEE_PACKAGE } from '@/lib/jee-package';
import { env } from 'cloudflare:workers';
import { constantTimeEqual, hmacSha256Hex } from '@/lib/razorpay';
import { getDatabase, jsonError } from '@/lib/server';

export async function POST(request: Request) {
  try {
    const webhookSecret = env.RAZORPAY_WEBHOOK_SECRET?.trim();
    if (!webhookSecret) return jsonError('Webhook is not configured.', 503);
    const signature = request.headers.get('x-razorpay-signature')?.trim() ?? '';
    const rawBody = await request.text();
    const expected = await hmacSha256Hex(webhookSecret, rawBody);
    if (!signature || !constantTimeEqual(expected.toLowerCase(), signature.toLowerCase())) return jsonError('Invalid webhook signature.', 401);

    const event = JSON.parse(rawBody) as {
      event?: string;
      payload?: { payment?: { entity?: { id?: string; order_id?: string; amount?: number; currency?: string; status?: string } } };
    };
    const payment = event.payload?.payment?.entity;
    if ((event.event === 'payment.captured' || event.event === 'order.paid') && payment?.order_id && (payment.amount === 1500 || payment.amount === 3000 || payment.amount === 2000 || payment.amount === 15000 || payment.amount === 20000 || payment.amount === 35000 || payment.amount === GRADE10_PACKAGE.amount || payment.amount === GRADE10_PACKAGE.previousAmount || payment.amount === ICSE10_PACKAGE.amount || payment.amount === ICSE10_PACKAGE.previousAmount || payment.amount === GRADE12_PACKAGE.amount || payment.amount === GRADE12_PACKAGE.previousAmount || payment.amount === JEE_PACKAGE.amount || payment.amount === JEE_PACKAGE.previousAmount) && payment.currency === 'INR' && payment.status === 'captured') {
      await getDatabase().prepare(
        `UPDATE payment_requests
         SET status = 'approved', reviewed_at = CURRENT_TIMESTAMP
         WHERE transaction_id = ? AND amount_paise = ? AND status = 'pending'
           AND substr(transaction_id, 1, 6) = 'order_'`,
      ).bind(payment.order_id, payment.amount).run();
    }
    return Response.json({ received: true });
  } catch (error) {
    console.error('Razorpay webhook error', error);
    return jsonError('Webhook could not be processed.', 500);
  }
}

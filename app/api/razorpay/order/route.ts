import { ICSE10_PACKAGE, icse10PackageOnSale } from '@/lib/icse10-package';
import { hasIcse10Package, isIcse10PackageTest } from '@/lib/icse10-package-access';
import { GRADE10_PACKAGE, grade10PackageOnSale } from '@/lib/grade10-package';
import { hasGrade10Package, isGrade10PackageTest } from '@/lib/grade10-package-access';
import { GRADE12_PACKAGE, grade12PackageOnSale } from '@/lib/grade12-package';
import { hasGrade12Package, isGrade12PackageTest } from '@/lib/grade12-package-access';
import { JEE_PACKAGE, jeePackageOnSale } from '@/lib/jee-package';
import { hasJeePackage, isJeePackageTest } from '@/lib/jee-package-access';
import { recoverPurchase } from '@/lib/payment-recovery';
import {canBuyBasics,hasBasicsPackage} from '@/lib/basics-access';
import {getBasicsProduct} from '@/lib/basics-catalog';
import { getIntegralsProduct, integralsPricePaise } from '@/lib/integrals-products';
import { getG12PracticeProduct, g12PracticePricePaise } from '@/lib/g12-practice-catalog';
import { quizPriceById } from '@/lib/free-quizzes/catalog';
import { getWorksheetProduct } from '@/lib/worksheets/catalog';
import { getPaperAssessment } from '@/lib/assessment';
import { getRazorpayConfiguration, isRazorpayTestUser, razorpayAuthorization } from '@/lib/razorpay';
import { getDatabase, getRequestUser, isAdmin, jsonError, sameOrigin } from '@/lib/server';


const orderIdPattern = /^order_[a-zA-Z0-9]+$/;

export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError('Invalid request origin.', 403);

  try {
    const user = await getRequestUser(request);
    if (!user) return jsonError('Please log in or sign up before paying.', 401);
    const config = getRazorpayConfiguration();
    if (!config) return jsonError('Secure online payment is temporarily unavailable. Please try again later.', 503);
    if (config.testMode && !isAdmin(user) && !isRazorpayTestUser(user.email)) {
      return jsonError('Online payment is being tested. Paid chapter access will open after live payments are enabled.', 503);
    }

    const body = await request.json() as { studentName?: unknown; paperId?: unknown };
    const studentName = typeof body.studentName === 'string' ? body.studentName.trim() : '';
    const paperId = typeof body.paperId === 'string' ? body.paperId.trim() : '';
    if (studentName.length < 2 || studentName.length > 80) return jsonError('Please enter the student name.', 400);
    if (getWorksheetProduct(paperId)?.amount === 0) return jsonError('This worksheet is free. Open it without payment.', 400);
    const quizAmount = quizPriceById(paperId);
    if (paperId !== GRADE10_PACKAGE.id && paperId !== ICSE10_PACKAGE.id && paperId !== GRADE12_PACKAGE.id && paperId !== JEE_PACKAGE.id && !(quizAmount && quizAmount > 0) && !getPaperAssessment(paperId) && !getIntegralsProduct(paperId) && !getG12PracticeProduct(paperId) && !getBasicsProduct(paperId) && !getWorksheetProduct(paperId)) return jsonError('This question paper is unavailable.', 400);

    if (paperId === GRADE10_PACKAGE.id && !grade10PackageOnSale()) return jsonError('This package ended on 31 March 2027 and is no longer on sale.', 410);
    if (isGrade10PackageTest(paperId) && await hasGrade10Package(user)) return Response.json({alreadyPaid:true,paperId});
    if (paperId === ICSE10_PACKAGE.id && !icse10PackageOnSale()) return jsonError('This package ended on 31 March 2027 and is no longer on sale.', 410);
    if (isIcse10PackageTest(paperId) && await hasIcse10Package(user)) return Response.json({alreadyPaid:true,paperId});
    if (paperId === GRADE12_PACKAGE.id && !grade12PackageOnSale()) return jsonError('This package ended on 31 May 2027 and is no longer on sale.', 410);
    if (isGrade12PackageTest(paperId) && await hasGrade12Package(user)) return Response.json({alreadyPaid:true,paperId});
    if (paperId === JEE_PACKAGE.id && !jeePackageOnSale()) return jsonError('This package ended on 31 May 2027 and is no longer on sale.', 410);
    if (isJeePackageTest(paperId) && await hasJeePackage(user)) return Response.json({alreadyPaid:true,paperId});

    const recovered = await recoverPurchase(user.userId, paperId, config);
    if (recovered.approved) return Response.json({ alreadyPaid: true, paperId });

    if(getBasicsProduct(paperId)){if(await hasBasicsPackage(user,paperId==='maths-basics-5-8'?'base':'extension'))return Response.json({alreadyPaid:true,paperId});if(!await canBuyBasics(user,paperId))return jsonError('Complete the free first level in this folder before unlocking the package. Refresh this page to see your current price.',403);}
    const AMOUNT_PAISE = paperId === GRADE10_PACKAGE.id ? GRADE10_PACKAGE.amount : paperId === ICSE10_PACKAGE.id ? ICSE10_PACKAGE.amount : paperId === GRADE12_PACKAGE.id ? GRADE12_PACKAGE.amount : paperId === JEE_PACKAGE.id ? JEE_PACKAGE.amount : getBasicsProduct(paperId)?getBasicsProduct(paperId)!.amount:getWorksheetProduct(paperId)?getWorksheetProduct(paperId)!.amount:quizAmount ? quizAmount : getIntegralsProduct(paperId) ? integralsPricePaise(paperId) : getG12PracticeProduct(paperId) ? g12PracticePricePaise(paperId) : 3000;
    const database = getDatabase();
    const pendingOrder = await database.prepare(
      `SELECT transaction_id
       FROM payment_requests
       WHERE user_id = ? AND paper_id = ? AND status = 'pending' AND amount_paise = ?
         AND substr(transaction_id, 1, 6) = 'order_'
         AND created_at >= datetime('now', '-14 minutes')
       ORDER BY created_at DESC
       LIMIT 1`,
    ).bind(user.userId, paperId, AMOUNT_PAISE).first<{ transaction_id: string }>();
    if (pendingOrder && orderIdPattern.test(pendingOrder.transaction_id)) {
      return Response.json({
        keyId: config.keyId,
        orderId: pendingOrder.transaction_id,
        amount: AMOUNT_PAISE,
        currency: 'INR',
        paperId,
        resumed: true,
      });
    }

    const requestId = crypto.randomUUID();
    const orderResponse = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        authorization: razorpayAuthorization(config.keyId, config.keySecret),
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        amount: AMOUNT_PAISE,
        currency: 'INR',
        receipt: `rmc-${requestId}`,
        notes: { paper_id: paperId, student_email: user.email },
      }),
    });
    const order = await orderResponse.json() as { id?: string; amount?: number; currency?: string; error?: { description?: string } };
    if (!orderResponse.ok || !order.id || order.amount !== AMOUNT_PAISE || order.currency !== 'INR') {
      console.error('Razorpay order error', order);
      return jsonError(order.error?.description ?? 'Razorpay could not start the payment.', 502);
    }

    await database.prepare(
      `INSERT INTO payment_requests
        (id, user_id, student_name, paper_id, transaction_id, amount_paise, status)
       VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
    ).bind(requestId, user.userId, studentName, paperId, order.id, AMOUNT_PAISE).run();

    return Response.json({ keyId: config.keyId, orderId: order.id, amount: AMOUNT_PAISE, currency: 'INR', paperId });
  } catch (error) {
    console.error('Razorpay order creation error', error);
    return jsonError('Checkout could not start safely. Use Check completed payment before trying again.', 502);
  }
}

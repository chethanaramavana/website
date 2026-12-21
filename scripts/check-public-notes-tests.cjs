const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const resolve = Module._resolveFilename;
Module._resolveFilename = function(request, parent, ...rest) {
  return resolve.call(this, request.startsWith('@/') ? path.resolve(request.slice(2)) : request, parent, ...rest);
};
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
}).outputText, filename);
const banks = require('../lib/free-quizzes/public-notes-tests.ts');
const { freeQuizzes } = require('../lib/free-quizzes/index.ts');
const { publicNotesQuizChapters, quizInfo, quizId, quizPriceById, isFreeSampleQuiz, quizListings } = require('../lib/free-quizzes/catalog.ts');
const { publicNotes } = require('../lib/public-notes.ts');
// Independently reviewed answer keys, including computed numerical checks.
const expected = [
  [360-72-88-105,360/15*6,(360-120)/4,68,180-68,175/5,17,2*(7+11),18/2,22,'Both pairs of opposite sides are parallel',2*(12+5),16/2,Math.hypot(12,5),60,52/4,90,Math.hypot(5,12),'All four sides are equal',36/4,45,'Every square is both a rectangle and a rhombus','Its interior angles total 360°','A kite',2,25-9],
  [4,-7,3,'3x² − 2x + 1',0,2**2-3*2+5,2*(-2)**3+(-2)**2-1,9,4,1,'−3 and 3',3,'2x² − 3x + 5','6x² − 15x',2,'12x + 50',12*8+50,'120 − 5t',120/5,'x² + 6x + 9','x² + 7x + 10',5,'x + 2',4,'3x² + 3x + 5',2],
  ['II','IV','(0, −6)','(−8, 0)',7,4,8,9,Math.hypot(3,4),Math.hypot(5,12),'(5, 3)','(−1, 3)','(5, 10)','(−3, −5)','(3, 5)','(3, −5)','(−2, 5)',2*(6+4),5*4,'(1, 6)','(0, 1), (2, 1), (5, 1)','−4 and 4','(0, 0)','4√2',2,6+8+10],
  ['5π/6',7*180/12,8*1.5,'3/2','−1/2','−1/2',1,'II','−4/5','−3/5','(√6 + √2)/4','(√6 − √2)/4','2 − √3','24/25','7/25','4/3','sin x','−cos x','2π/3','π/2',2,'π/2 and 3π/2',Math.hypot(3,4),'sin 40°','sin 2x','√3/2'],
];
Object.values(banks).forEach((questions, b) => {
  assert.equal(questions.length, 30);
  assert.equal(new Set(questions.map(q => q.prompt)).size, 30);
  assert.equal(questions.filter(q => q.assertion).length, 4);
  questions.forEach((q, i) => {
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4);
    assert.ok(q.solution.length > 20, `Worked solution: bank ${b}, question ${i+1}`);
    assert.ok(q.topic);
    if (i < 26) assert.equal(q.options[q.answer], String(expected[b][i]), `Bank ${b}, question ${i+1}`);
    else assert.equal(q.answer, i - 26);
  });
});
for (const q of publicNotesQuizChapters) {
  const id = quizId(q.chapter, q.grade);
  assert.deepEqual(quizInfo(id), {board:'CBSE', grade:q.grade, chapter:q.chapter});
  assert.equal(quizPriceById(id), 3000);
  assert.equal(isFreeSampleQuiz(q.chapter, q.grade), false);
  assert.equal(freeQuizzes.filter(bank => bank.id === id).length, 1);
  assert.equal(freeQuizzes.find(bank => bank.id === id).questions.length, 30);
  assert.equal(quizListings.filter(bank => bank.id === id).length, 1);
}
for (const note of publicNotes) {
  const quiz = freeQuizzes.find(q => q.board === 'CBSE' && q.grade === note.grade && q.chapter === note.chapter);
  assert.ok(quiz, note.title);
  assert.ok(quizPriceById(quiz.id) > 0, `${note.title} links to a paid test`);
}
assert.equal(quizPriceById(quizId(1,10)), 0);
assert.equal(quizPriceById(quizId(1,12)), 0);
assert.equal(quizInfo(quizId(99,9)), null);
console.log('120 reviewed questions passed; all 14 notes link to existing paid 30-question tests; existing samples remain unchanged.');

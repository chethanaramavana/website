export type SampleLesson = {
  slug: string;
  title: string;
  level: string;
  summary: string;
  introduction: string;
  explanation: { title: string; paragraphs: string[] }[];
  example: { question: string; steps: string[]; answer: string; check: string };
  mistake: { title: string; text: string };
  practice: { question: string; answer: string }[];
};

export const sampleLessons: SampleLesson[] = [
  {
    slug: 'equivalent-fractions',
    title: 'Why one half is the same as two quarters',
    level: 'Grades 5–7',
    summary: 'Use equal strips to understand equivalent fractions, then add fractions with different denominators.',
    introduction: 'Imagine two identical chocolate bars. Break one into two equal pieces and the other into four. Half of the first bar is the same amount of chocolate as two quarters of the second. The pieces are smaller, but you have more of them.',
    explanation: [
      {
        title: 'What the two numbers tell you',
        paragraphs: [
          'In a fraction, the bottom number tells you how many equal parts make one whole. The top number tells you how many of those parts you are counting. In 1/2, the whole has two equal parts and you are counting one. In 2/4, the whole has four equal parts and you are counting two.',
          'Fractions describe amounts relative to a whole. To compare the shaded parts in the picture, the two strips must represent the same-sized whole. Half of a very large chocolate bar can be more chocolate than half of a small one.',
        ],
      },
      {
        title: 'Change the pieces, keep the amount',
        paragraphs: [
          'Cut each half into two equal pieces. One shaded half becomes two shaded quarters. There are now four pieces altogether. Both numbers have doubled, so 1/2 = 2/4.',
          'Multiplying the top and bottom numbers by the same positive whole number gives an equivalent fraction. For example, 2/3 = 4/6. Dividing both numbers by a common factor reverses this process. Dividing 6 and 8 by 2 gives 6/8 = 3/4.',
        ],
      },
    ],
    example: {
      question: 'You walk 1/2 km in the morning and 1/4 km in the evening. How far do you walk altogether?',
      steps: [
        'Write the half in quarters so both distances use the same-sized parts. 1/2 = 2/4.',
        'Add the number of quarters. 2/4 + 1/4 = 3/4.',
      ],
      answer: 'You walk 3/4 km altogether.',
      check: 'Three quarters is more than a half and less than one whole kilometre. That fits the two distances.',
    },
    mistake: {
      title: 'Keep the size of each part',
      text: 'When you add quarters, you count quarters. The denominator stays 4. Adding the denominators would change the size of the pieces, so 1/2 + 1/4 is not 2/6.',
    },
    practice: [
      { question: 'Write 3/5 with denominator 10.', answer: 'Multiply both numbers by 2. 3/5 = 6/10.' },
      { question: 'Simplify 8/12.', answer: 'Divide both numbers by 4. 8/12 = 2/3.' },
      { question: 'Find 1/3 + 1/6.', answer: '1/3 = 2/6, so 2/6 + 1/6 = 3/6 = 1/2.' },
    ],
  },
  {
    slug: 'percentages',
    title: 'Understand a percentage before using a formula',
    level: 'Grades 7–10',
    summary: 'See what “out of 100” means and calculate a shop discount step by step.',
    introduction: 'A percentage describes a share using 100 equal parts. If 25 of those parts are shaded, 25% is shaded. The symbol % means “per hundred”. The whole could be a class, a price or a length. Always decide what the whole represents first.',
    explanation: [
      {
        title: 'Connect percentages to fractions',
        paragraphs: [
          'The grid has 100 squares and 25 are shaded. That is 25 out of 100, or 25/100. Simplify the fraction by dividing both numbers by 25. You get 1/4. So 25% means one quarter.',
          'Similarly, 50% means 50/100 = 1/2, and 10% means 10/100 = 1/10. These familiar fractions make many percentage calculations easier. For example, 50% of 80 is half of 80, which is 40.',
        ],
      },
      {
        title: 'Find the percentage of a quantity',
        paragraphs: [
          'To find 10% of an amount, divide the amount by 10. To find 5%, take half of that answer. To find 15%, combine the 10% part and the 5% part.',
          'You can also find 1% by dividing the whole by 100, then multiply by the percentage you need. If a class has 40 students, 1% represents 0.4 of the class. Then 25% represents 25 × 0.4 = 10 students. The intermediate value can be a decimal even when the final answer counts whole students.',
        ],
      },
    ],
    example: {
      question: 'A school bag costs ₹800. The shop offers a 15% discount. How much do you pay?',
      steps: [
        'Find 10% of ₹800. 800 ÷ 10 = ₹80.',
        'Find 5% by halving ₹80. That gives ₹40.',
        'The 15% discount is ₹80 + ₹40 = ₹120.',
        'Subtract the discount from the original price. ₹800 − ₹120 = ₹680.',
      ],
      answer: 'You pay ₹680.',
      check: 'A 15% discount leaves 85% to pay. 80% of ₹800 is ₹640 and 5% is ₹40. Together they make ₹680.',
    },
    mistake: {
      title: 'Discount and final price are different amounts',
      text: 'The discount is the amount saved. The final price is what remains after subtracting that saving. A 15% discount on ₹800 is ₹120, so the customer pays ₹680.',
    },
    practice: [
      { question: 'Find 25% of 60.', answer: '25% is one quarter. 60 ÷ 4 = 15.' },
      { question: 'A ₹500 book has a 20% discount. Find the sale price.', answer: '10% is ₹50, so 20% is ₹100. The sale price is ₹500 − ₹100 = ₹400.' },
      { question: 'A student scores 18 out of 20. What percentage is that?', answer: 'Multiply both numbers by 5 to express the score out of 100. 18/20 = 90/100 = 90%.' },
    ],
  },
  {
    slug: 'simple-equations',
    title: 'Solve an equation by keeping both sides equal',
    level: 'Grades 7–10',
    summary: 'Use a balance to understand an unknown number, solve a two-step equation and check the result.',
    introduction: 'Two sides of a balance carry equal weights. You can take the same weight off both sides and they will still balance. An equation follows the same idea. The equals sign says that the expressions on its left and right have the same value.',
    explanation: [
      {
        title: 'Let a letter stand for the unknown',
        paragraphs: [
          'Suppose three identical sealed bags and two loose marbles weigh the same as fourteen loose marbles. Each marble has the same weight. Let x be the number of marbles in each sealed bag. Three bags contain 3x marbles, so the balance gives the equation 3x + 2 = 14.',
          'The unknown x represents one number, and each identical bag represents that same number. The expression 3x means three times x. Solving the equation means finding the value of x that makes the statement true.',
        ],
      },
      {
        title: 'Undo one operation at a time',
        paragraphs: [
          'To find what is in the bags, first remove the two loose marbles from each side. The balance now shows three bags equal to twelve marbles. This is 3x = 12.',
          'Share those twelve marbles equally between the three bags. Each bag must contain four marbles. Dividing both sides of 3x = 12 by 3 gives x = 4. Subtraction and division worked here because they reversed the addition and multiplication in the original expression.',
        ],
      },
    ],
    example: {
      question: 'Solve 3x + 2 = 14.',
      steps: [
        'Subtract 2 from both sides. 3x + 2 − 2 = 14 − 2.',
        'Simplify to get 3x = 12.',
        'Divide both sides by 3 to get x = 4.',
      ],
      answer: 'The unknown number is 4.',
      check: 'Put 4 into the original equation. 3 × 4 + 2 = 12 + 2 = 14. The left side equals the right side.',
    },
    mistake: {
      title: 'Make the same change on both sides',
      text: 'Removing 2 from only one side would make the two sides unequal. Write the operation on both sides until the steps become familiar. Then check your answer in the original equation.',
    },
    practice: [
      { question: 'Solve x + 7 = 12.', answer: 'Subtract 7 from both sides. x = 5. Check that 5 + 7 = 12.' },
      { question: 'Solve 2x + 3 = 11.', answer: 'Subtract 3 to get 2x = 8, then divide by 2. x = 4.' },
      { question: 'Three identical notebooks cost ₹90 in total. Write and solve an equation for the price of one.', answer: 'Let x be the price of one notebook. 3x = 90, so x = 30. Each notebook costs ₹30.' },
    ],
  },
];

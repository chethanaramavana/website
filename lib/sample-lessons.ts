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
    slug: 'ratios-in-a-recipe',
    title: 'Keep the same taste when the recipe grows',
    level: 'Grades 6–8',
    summary: 'Make a fruit mix, scale equal batches and see why a ratio compares parts rather than totals.',
    introduction: 'Asha makes a fruit mix with two pieces of mango and three grapes. Her friend likes the balance of the two fruits. Now four friends arrive. Adding only mango would change the mix. How can Asha make more while keeping the same balance? Imagine making another identical little batch each time.',
    explanation: [
      { title: 'One batch is a picture of the ratio', paragraphs: [
        'The ratio of mango pieces to grapes is 2:3. Read this as “two mango pieces for every three grapes”. The order matters: the ratio of grapes to mango pieces is 3:2. We are comparing counts of pieces, not their weights or sweetness.',
        'There are five pieces altogether in one batch. Mango makes up 2/5 of the total, and grapes make up 3/5. The ratio 2:3 does not mean that mango is 2/3 of the whole. It means there are two mango pieces for every three grapes.',
      ] },
      { title: 'Repeat the whole batch', paragraphs: [
        'Two identical batches contain four mango pieces and six grapes. Three batches contain six mango pieces and nine grapes. Each time, both counts are multiplied by the same number. That is why 2:3, 4:6 and 6:9 describe the same balance.',
        'Adding the same number to both counts usually changes a ratio. If Asha adds two of each fruit to the original batch, she gets 4:5. There are now four mango pieces for five grapes, rather than two for three. Repeating batches works because it scales every part together.',
      ] },
      { title: 'Share a total in a given ratio', paragraphs: [
        'Suppose Asha wants exactly twenty pieces in the ratio 2:3. One batch has 2 + 3 = 5 pieces. Twenty pieces therefore make four whole batches. Four batches need eight mango pieces and twelve grapes.',
        'For a general ratio, first add the parts to find how many equal shares make the whole. Divide the total by that sum, then give each quantity its number of shares. Check both the total and the ratio. This method also works when the shares are lengths, money or masses, provided the quantities use compatible units.',
      ] },
    ],
    example: { question: 'Asha prepares 35 pieces of fruit in the ratio 2 mango pieces to 3 grapes. How many of each does she need?', steps: ['Each batch has 2 + 3 = 5 pieces.', 'There are 35 ÷ 5 = 7 batches.', 'Mango: 7 × 2 = 14 pieces. Grapes: 7 × 3 = 21.'], answer: 'She needs 14 mango pieces and 21 grapes.', check: '14 + 21 = 35. Dividing both counts by 7 gives 2:3, so the total and the balance both work.' },
    mistake: { title: 'Read the order and name the whole', text: 'Write what each number represents before calculating. A mango-to-grape ratio of 2:3 is different from a grape-to-mango ratio of 2:3. When finding a fraction of the whole, use all five parts as the denominator.' },
    practice: [
      { question: 'How many grapes go with 10 mango pieces in the same mix?', answer: '10 ÷ 2 = 5 batches. Each needs 3 grapes, so use 5 × 3 = 15 grapes.' },
      { question: 'Share ₹60 between two people in the ratio 1:2.', answer: 'There are 3 equal shares. Each is ₹60 ÷ 3 = ₹20. The amounts are ₹20 and ₹40.' },
      { question: 'Does a mix of 8 mango pieces and 10 grapes match 2:3?', answer: 'No. Eight mango pieces make four batches, which would need 12 grapes. The ratio 8:10 simplifies to 4:5.' },
    ],
  },
  {
    slug: 'area-and-perimeter',
    title: 'The garden fence and the space inside',
    level: 'Grades 5–8',
    summary: 'Build a garden on a square grid and discover why equal areas can need different lengths of fence.',
    introduction: 'Mina plans a rectangular vegetable garden. She needs fencing around the edge and soil covering the inside. These are two different jobs. A long, narrow garden and a compact garden can hold the same number of square planting patches while needing different amounts of fence. Try moving the sides in the picture.',
    explanation: [
      { title: 'Walk around the boundary', paragraphs: [
        'Perimeter is the total length around a shape. For a rectangle 6 metres long and 4 metres wide, walk along all four sides: 6 + 4 + 6 + 4 = 20 metres. Opposite sides match, so you can also write 2 × (6 + 4).',
        'Metres measure length. If Mina buys fencing, she needs a length, not a number of square metres. The calculation assumes a closed rectangular boundary. If a gate replaces part of the fence, subtract its width from the fence required.',
      ] },
      { title: 'Cover the surface with equal squares', paragraphs: [
        'Area measures the surface inside the boundary. Imagine covering the garden with squares that are each one metre by one metre. A 6-by-4 rectangle has four rows of six squares, so it covers 24 square metres.',
        'Length × width counts the squares because the rows are equal. Both measurements must use the same unit first. For example, 200 centimetres is 2 metres. A 200-centimetre by 3-metre rectangle has area 2 × 3 = 6 square metres.',
      ] },
      { title: 'The same space can have a different boundary', paragraphs: [
        'A 6-by-4 garden and an 8-by-3 garden both cover 24 square metres. The first needs 20 metres around its edge, while the second needs 22 metres. The area stayed the same, but the shape changed.',
        'Equal perimeters do not guarantee equal areas either. A 6-by-4 rectangle and a 7-by-3 rectangle both have perimeter 20 metres. Their areas are 24 and 21 square metres. Use the grid to count inside squares and boundary edges separately rather than guessing one measurement from the other.',
      ] },
    ],
    example: { question: 'A rectangular garden is 8 m long and 3 m wide. Find its area and the fence length if a 1 m gate replaces part of the boundary.', steps: ['Count the surface: 8 × 3 = 24 square metres.', 'Add all four sides: 8 + 3 + 8 + 3 = 22 metres.', 'The gate occupies 1 metre of the boundary, so fencing is 22 − 1 = 21 metres.'], answer: 'The area is 24 m² and 21 m of fencing is needed.', check: 'The gate and fence together cover 1 + 21 = 22 metres of boundary. The gate changes the fence length, not the garden area.' },
    mistake: { title: 'Let the units tell you what you measured', text: 'Use m for a boundary length and m² for a surface area. A formula is useful only after deciding what the question asks. Multiplying length and width will not tell you how much fence to buy.' },
    practice: [
      { question: 'Find the area and perimeter of a 5 m by 2 m rectangle.', answer: 'Area = 5 × 2 = 10 m². Perimeter = 5 + 2 + 5 + 2 = 14 m.' },
      { question: 'A square has side 4 cm. What are its area and perimeter?', answer: 'Area = 4 × 4 = 16 cm². Perimeter = 4 + 4 + 4 + 4 = 16 cm. The numerical values match here, but the units and measurements are different.' },
      { question: 'Which 12 m² garden needs less fencing: 6 m by 2 m or 4 m by 3 m?', answer: '6 by 2 needs 16 m. 4 by 3 needs 14 m. The 4-by-3 garden needs 2 m less fencing.' },
    ],
  },
  {
    slug: 'probability-in-a-bag',
    title: 'What can a bag of counters tell us about chance?',
    level: 'Grades 7–10',
    summary: 'Predict a colour, draw with replacement and compare a calculated probability with what actually happens.',
    introduction: 'A bag contains three gold counters and two blue counters. All five counters are the same size and shape. Riya mixes them and picks one without looking. Gold seems a better prediction, but does that mean it must be gold? Use the model to explore the difference between “more likely” and “certain”.',
    explanation: [
      { title: 'Count the equally likely outcomes', paragraphs: [
        'Imagine labelling the counters G1, G2, G3, B1 and B2. In an ideal fair draw, each individual counter has the same chance of being picked. There are five equally likely outcomes and three give gold. The probability of gold is therefore 3/5, or 60%.',
        'There are only two colours, but the colours are not equally likely: there are more gold counters. Counting colours and writing 1/2 would ignore the contents of the bag. The favourable-outcomes divided by total-outcomes rule requires equally likely outcomes.',
      ] },
      { title: 'Put the counter back before the next draw', paragraphs: [
        'The model returns each counter to the bag and mixes again. This is drawing with replacement. Every draw starts with three gold and two blue counters, so the probability of gold stays 3/5.',
        'Without replacement, the next draw would use a different bag. After removing one gold counter, two gold and two blue would remain, giving probability 2/4 for gold next. Always check whether the object is replaced before using the same probability repeatedly.',
      ] },
      { title: 'A probability is not a promise about a short run', paragraphs: [
        'A 60% chance does not guarantee exactly six gold results in ten draws. You might see four, seven or another count. Even several blue results in a row do not make gold certain on the next independent draw: the bag still has the same five counters.',
        'The experimental proportion is the number of gold results divided by the number of draws actually made. Over many independent fair draws it tends to settle near 3/5, but it can move away from 3/5 along the way. The picture uses computer-generated random choices to model the bag; it is a learning model, not a physical experiment.',
      ] },
    ],
    example: { question: 'Riya draws 20 times with replacement and gets gold 11 times. Compare the observed result with the bag probability.', steps: ['The bag probability is 3 gold counters out of 5: 3/5 = 60%.', 'The observed gold proportion is 11/20 = 55%.', 'These describe different things: the model probability and this particular run of draws.'], answer: 'The theoretical probability is 60%; the observed proportion is 55%.', check: 'The other 9 draws were blue, so 11 + 9 = 20. A difference in a short run does not by itself prove that the draw is unfair.' },
    mistake: { title: 'More likely does not mean guaranteed', text: 'Gold is more likely because three of the five equally likely counters are gold. Blue still has probability 2/5. Past results do not change the next draw when the counter is returned and the draws are independent.' },
    practice: [
      { question: 'What is the probability of blue in the original bag?', answer: 'There are 2 blue counters among 5 equally likely counters, so the probability is 2/5 = 40%.' },
      { question: 'A fair six-sided die has faces 1 to 6. What is the probability of an even number?', answer: 'The favourable faces are 2, 4 and 6: 3 of 6 equally likely outcomes. The probability is 3/6 = 1/2.' },
      { question: 'Three blue draws occur with replacement. Is gold certain next?', answer: 'No. Each draw starts with the original bag. Gold still has probability 3/5 and blue still has probability 2/5.' },
    ],
  },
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

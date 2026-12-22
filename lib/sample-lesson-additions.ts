import type { SampleLesson } from './sample-lessons';
type Addition = { title:string; paragraphs:string[]; examples:SampleLesson['example'][]; mistakes:string[] };
export const sampleLessonAdditions:Record<string,Addition> = {
  'ratios-in-a-recipe': {
    title:'Use one share as your measuring scoop',
    paragraphs:[
      'Think of the numbers in a ratio as labels on equal-sized scoops. A two-to-three mix uses two scoops of the first ingredient and three of the second. The scoop can hold one piece, four pieces or ten pieces, provided it represents the same count for both ingredients. Finding the value of one scoop is often easier than trying to remember a rule about ratios.',
      'You can work from a total, from one ingredient, or from a difference. These starting points answer different questions. A total of twenty pieces describes all five shares. A difference of six pieces describes the extra one share of grapes. Draw five equal boxes and label two mango and three grape before deciding which part the given number measures.',
    ],
    examples:[
      {question:'The same 2:3 mix has 18 grapes. How many mango pieces are needed?',steps:['The 18 grapes represent three equal shares, so one share contains 18 ÷ 3 = 6 pieces.','Mango uses two shares, giving 2 × 6 = 12 mango pieces.','The complete mix contains 12 + 18 = 30 pieces.'],answer:'Use 12 mango pieces with the 18 grapes.',check:'12:18 simplifies to 2:3. The mango fraction of the whole is 12/30 = 2/5, as in the original batch.'},
      {question:'In a 2:3 mix there are 8 more grapes than mango pieces. Find both counts.',steps:['The difference between three shares and two shares is one share. That one share represents the extra 8 grapes.','One share is therefore 8 pieces. Mango: 2 × 8 = 16. Grapes: 3 × 8 = 24.','The total is 40 pieces, although the question gave the difference rather than the total.'],answer:'There are 16 mango pieces and 24 grapes.',check:'24 − 16 = 8, and 16:24 simplifies to 2:3. Both conditions are satisfied.'},
    ],
    mistakes:['Do not divide a given ingredient count by the total number of shares. Eighteen grapes cover the three grape shares, not all five shares.','Check the measurement being compared. A ratio of counts is different from a ratio of masses when the pieces have different sizes.','Equivalent ratios need the same scale factor on both entries. Changing 2:3 to 4:5 adds two to each entry and changes the mixture.'],
  },
  'area-and-perimeter': {
    title:'Plan the job before choosing the calculation',
    paragraphs:[
      'Imagine placing a piece of string along the garden boundary and laying square mats inside it. The string records a journey around the edge; the mats record how much surface is covered. A drawing can help you decide which measurement is relevant even when a question does not use the words area or perimeter. Buying skirting involves a boundary. Buying floor covering involves a surface.',
      'A missing side is sometimes found by reversing the area calculation. If equal rows cover thirty square metres and each row is six metres long, there must be five one-metre-wide rows. This gives the width. Once both dimensions are known, walk around the four sides to find the perimeter. Do not substitute the area number into a length formula.',
    ],
    examples:[
      {question:'A rectangular play area has area 30 m² and length 6 m. Find its width and perimeter.',steps:['Six squares fit along each one-metre-wide row. Thirty squares require 30 ÷ 6 = 5 rows, so the width is 5 m.','The boundary is 6 + 5 + 6 + 5 = 22 m.','Write the width and perimeter in metres, because both describe lengths.'],answer:'The width is 5 m and the perimeter is 22 m.',check:'6 × 5 = 30 m², so the recovered width gives the stated area.'},
      {question:'A floor is 4 m by 3 m. Square tiles have side 50 cm. How many tiles cover it without gaps or cutting?',steps:['Convert 50 cm to 0.5 m so the measurements use the same unit.','Along the length fit 4 ÷ 0.5 = 8 tiles. Along the width fit 3 ÷ 0.5 = 6 tiles.','Six rows of eight tiles contain 6 × 8 = 48 tiles.'],answer:'48 tiles are needed.',check:'Each tile covers 0.25 m². The 48 tiles cover 12 m², matching 4 × 3. This calculation ignores grout gaps and spare tiles.'},
    ],
    mistakes:['Convert both lengths to a common unit before multiplying. The numbers 4 metres and 50 centimetres cannot be multiplied as if their units were already identical.','A gate changes the fence purchased, but it does not remove a strip of planting area. Subtract its width from the boundary length only.','Two shapes can have equal area and unequal perimeter. Count or calculate each measurement separately instead of assuming that one determines the other.'],
  },
  'probability-in-a-bag': {
    title:'Explain the experiment before counting outcomes',
    paragraphs:[
      'A useful probability answer includes the conditions of the draw. Are the counters mixed? Can the person feel a difference between them? Is the selected counter put back? A mathematical bag model assumes that individual counters are equally likely to be selected. If these conditions fail in a real experiment, the calculation may not describe what happens.',
      'Probability compares an event with all possible outcomes of a single trial. Experimental frequency counts what happened in trials already completed. You can compare them, but they are not interchangeable. A small sample may differ substantially from the prediction. Repeating the experiment helps us study variability; it does not force the next result to compensate for earlier results.',
    ],
    examples:[
      {question:'A bag holds 4 red, 3 blue and 1 green counter. What is the probability of drawing something other than blue?',steps:['There are 4 + 3 + 1 = 8 equally likely individual counters.','Not blue means red or green, giving 4 + 1 = 5 favourable counters.','The probability is 5/8. Alternatively, subtract the blue probability: 1 − 3/8 = 5/8.'],answer:'The probability of not blue is 5/8.',check:'Blue and not blue cover every outcome and cannot happen together, so 3/8 + 5/8 = 1.'},
      {question:'From the original three-gold, two-blue bag, what is the chance of two gold draws with replacement?',steps:['The first gold probability is 3/5. Put that counter back and mix, restoring the same bag.','Each first-draw result branches into five possible second counters. There are 5 × 5 = 25 equally likely ordered pairs.','Three gold choices on the first draw and three on the second give 3 × 3 = 9 favourable pairs.'],answer:'The probability is 9/25, or 36%.',check:'Without replacement the second gold probability would be 2/4 after a first gold. That different experiment would give 3/5 × 2/4 = 3/10.'},
    ],
    mistakes:['Do not treat two colours as two equally likely outcomes when their counter counts differ.','A probability of zero means impossible in the specified model; a small positive probability still allows the event to occur.','Several blue draws do not make a gold draw due next when replacement restores the same bag. The next draw still has gold probability 3/5.'],
  },
  'equivalent-fractions': {
    title:'Use a common-sized piece to compare and combine',
    paragraphs:[
      'Imagine two identical paper strips. One is divided into thirds and the other into sixths. The pieces have different sizes, so counting one kind of piece alongside the other can be misleading. Cut each third into two equal pieces. Now both strips use sixths, and you can compare their shaded lengths directly. The amount of paper has not changed; only the way we count it has changed.',
      'A common denominator is a common unit of counting. It need not be the smallest possible denominator, but a smaller common denominator often keeps the arithmetic easier. For thirds and quarters, twelfths work because each third contains four twelfths and each quarter contains three. The numerator tells you how many of those common units you have.',
    ],
    examples:[
      {question:'Which is larger, 2/3 or 3/4? Show the comparison using equal-sized parts.',steps:['Use identical wholes and divide each into 12 equal pieces.','Two thirds is 8/12 because both numerator and denominator are multiplied by 4. Three quarters is 9/12 because both are multiplied by 3.','Nine twelfths is greater than eight twelfths, so 3/4 is larger by 1/12.'],answer:'3/4 is greater than 2/3.',check:'Both fractions are between a half and one. The difference 1/12 is small, which agrees with the strip picture.'},
      {question:'A ribbon is 5/6 m long. You cut off 1/4 m. How much remains?',steps:['Sixths and quarters can both be expressed in twelfths. Write 5/6 = 10/12 and 1/4 = 3/12.','Subtract the counted pieces: 10/12 − 3/12 = 7/12.','Seven and twelve have no common positive factor greater than one, so the result is already in simplest form.'],answer:'7/12 m of ribbon remains.',check:'Add the cut piece back: 7/12 + 3/12 = 10/12 = 5/6. The original length is recovered.'},
    ],
    mistakes:['Multiplying only the numerator changes the amount. To make an equivalent fraction, apply the same non-zero factor to numerator and denominator.','A larger denominator does not automatically mean a larger fraction. With equal numerators, more equal pieces in the whole makes each piece smaller.','When simplifying, divide numerator and denominator by a common factor. Subtracting the same number from them does not generally preserve the fraction.'],
  },
  percentages: {
    title:'Keep track of which amount counts as one hundred percent',
    paragraphs:[
      'In a discount problem the original price is usually the whole. In a test-score problem the maximum possible mark is the whole. These wholes may have very different numerical sizes, but one hundred percent always describes all of the chosen reference amount. Write that reference beside your working before calculating. This habit prevents many errors in reverse-percentage questions.',
      'Successive percentage changes use changing reference amounts. If a price falls and later rises, the second percentage is applied to the reduced price. Equal percentage decreases and increases therefore do not usually undo each other. You can see why by imagining ten-percent strips whose widths are recalculated whenever the whole changes.',
    ],
    examples:[
      {question:'A jacket costs ₹720 after a 10% discount. What was its original price?',steps:['A 10% reduction leaves 90% of the original price. Thus ₹720 represents 90 equal percentage shares.','One percent of the original is 720 ÷ 90 = ₹8.','One hundred percent is 100 × 8 = ₹800.'],answer:'The original price was ₹800.',check:'10% of ₹800 is ₹80. Subtracting gives ₹720. Adding 10% of ₹720 instead would use the wrong reference amount.'},
      {question:'A ₹1,000 item is reduced by 20%, then its new price rises by 20%. Does it return to ₹1,000?',steps:['The reduction is 20% of ₹1,000 = ₹200, leaving ₹800.','The increase is now 20% of ₹800 = ₹160, giving ₹960.','Compare ₹960 with the original ₹1,000: the final price is ₹40 lower.'],answer:'No. The final price is ₹960.',check:'The decrease and increase use different wholes. The second ₹160 change is smaller than the first ₹200 change.'},
    ],
    mistakes:['A percentage is a rate, not a rupee amount. A 15% discount does not mean subtracting ₹15 from every price.','Distinguish the amount saved from the final amount paid, and label both if the question requests both.','For a percentage change, divide the change by the original amount. Reversing this reference can produce a plausible-looking but incorrect percentage.'],
  },
  'simple-equations': {
    title:'Build the equation from the story, then check the story again',
    paragraphs:[
      'A letter is a name for an unknown quantity, not a signal to start moving symbols without thinking. Decide what one x measures. It might be the price of one notebook, a length in centimetres or a number of marbles. Write an equation that matches the complete situation. A correct calculation cannot rescue an equation that describes the wrong quantities.',
      'Undo operations in the reverse order from how the expression was built. In three times a number plus two, multiplication happens before addition, so solving starts by undoing the addition. Brackets matter: three times the sum of a number and two is a different expression. Use the balance idea at each step to preserve equality rather than memorising an unexplained sign-changing rule.',
    ],
    examples:[
      {question:'A taxi charges ₹40 plus ₹12 per kilometre. The bill is ₹100. How far was the trip?',steps:['Let x be the distance in kilometres. The fixed charge and distance charge give 40 + 12x = 100.','Subtract ₹40 from both sides to get 12x = 60.','Divide by 12: x = 5. State the distance with its unit.'],answer:'The trip was 5 km.',check:'The distance charge is 12 × 5 = ₹60. Adding the ₹40 fixed charge gives the stated ₹100 bill.'},
      {question:'Solve 2(x + 3) = 18, explaining the brackets.',steps:['The brackets describe one group containing x + 3. There are two identical groups.','Divide both sides by 2 to get x + 3 = 9. Subtract 3 from both sides, giving x = 6.','You could instead expand to 2x + 6 = 18, then subtract 6 and divide by 2. Both routes preserve equality.'],answer:'x = 6.',check:'Put 6 into the original brackets: 2 × (6 + 3) = 2 × 9 = 18. The original equation is true.'},
    ],
    mistakes:['Do not remove brackets by multiplying only the first term. Two groups of x + 3 contain 2x + 6, not 2x + 3.','Dividing an equation means dividing every term on each side, or dividing an entire grouped side.','Check by substitution into the original equation. A sign error made earlier can be invisible if you check only the last simplified line.'],
  },
};

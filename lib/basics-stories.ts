/** Short fictional situations tied to the quantities in the existing pictures.
 * They introduce ideas, not new tests, results or requirements for progress. */
export type BasicsStory={title:string;scene:string;question:string};
const story=(title:string,scene:string,question:string):BasicsStory=>({title,scene,question});
export const basicsStories:Record<string,BasicsStory[]>={
 numbers:[
  story('Asha’s counting adventures','A night sky, a picnic basket and a walk along her street give Asha three ways to think about numbers.','Where does counting begin—and what happens when nothing is left?'),
  story('Asha packs pencils','Asha ties 10 loose pencils into 1 bundle. She packs 10 bundles into 1 box. She has 2 boxes, 4 bundles and 6 loose pencils.','How many pencils does she have? Count the boxes, then the bundles, then the loose pencils.'),
  story('Two places on the path','Dev stops at marker 4 on a walking path. Asha walks on to marker 7. The markers increase by one as they go right.','Who has reached the larger number? How can the picture tell you?'),
 ],
 'addition-subtraction':[
  story('The sticker swap','Asha brings 8 stickers to school. Dev brings 5. They put their collections side by side before deciding whether to join them or compare them.','How many do they have together? How many more does Asha have?'),
  story('New books for the library','The school library has 268 books. A delivery brings 157 more. Asha records the total using hundreds, tens and ones.','What should she do when a column contains ten or more?'),
  story('The library lends its books','There are 502 books on the shelves. After 178 are borrowed, Dev counts what remains. The tens column starts with zero.','How can he exchange a hundred so that he can subtract the ones?'),
 ],
 'multiplication-division':[
  story('Asha’s flower garden','Asha plants flowers in straight rows. She puts 6 flowers in every row and plants 4 rows.','Must she count every flower one by one, or can the equal rows help?'),
  story('A patchwork for the classroom','Dev makes a rectangular patchwork 13 squares wide and 4 squares high. He splits its width into 10 squares and 3 squares.','Can two smaller rectangles make the multiplication easier?'),
  story('Sharing the craft materials','Four groups are making posters. Asha gives each group 4 counters, arranging them in separate trays.','What does equal sharing look like? What if a few counters are left over?'),
 ],
 estimation:[
  story('Enough cups for the fair?','The class expects 198 visitors. The cups come in packs of 100. Dev needs a sensible planning number before the visitors arrive.','Is 198 closer to 190 or 200? When would an exact count still matter?'),
  story('The sign beside the road','Asha has walked 347 metres. A sign gives distances to the nearest ten metres, so she looks at 340 and 350.','Which distance is nearer, and how far away is it?'),
  story('A quick shopping plan','Dev plans to spend ₹287 on one item and ₹412 on another. Before paying, he makes an estimate using friendlier numbers.','Would about ₹700 be sensible? Why is that an estimate rather than the exact bill?'),
  story('A suspicious bill','The class buys 19 art kits at ₹42 each. A bill reading ₹7,980 makes Asha pause.','How can 20 × 40 help her notice that something is wrong?'),
 ],
 integers:[
  story('A lift with a ground floor','Dev starts at the ground floor, labelled 0. The basement floors are below zero, and the upper floors are above it.','How would you describe a floor at −4 and a floor at 2?'),
  story('The jumping game','Asha draws a number line in the playground. Dev stands on a number and faces the positive side. A positive number means walk forward; a negative number means walk backward.','Dev stands on 2 and must add −6. Where will he stop?'),
  story('Turn around for minus','In the next round, Asha adds a new rule: a minus sign means Dev must turn around before he walks.','Dev stands on 4. How can 4 − (−3) take him to the right?'),
  story('Equal jumps','Dev starts at 0 and makes 3 equal jumps of 2 steps each. Then Asha asks him to jump backward instead.','Where does he land each time? What happens if he turns around first?'),
  story('How long is each jump?','Asha marks −12 on the line. Dev must reach it from 0 in 3 equal jumps.','How long must each jump be, and in which direction?'),
 ],
 'operation-order':[
  story('A second helping of stickers','Asha shares 24 stickers equally among 6 children. Then every child receives the same share once more.','For 24 ÷ 6 × 2, which calculation comes first when you read from the left?'),
  story('Packing the art table','Each of 3 packs contains 8 red pens and 2 blue pens. The class uses 4 pens.','Why should we find the pens in one pack before multiplying by 3?'),
 ],
 'factors-multiples':[
  story('Seedlings in rows','Dev has 18 seedlings. He wants to plant them in equal rows with none left over.','Which row sizes work? Which leave seedlings over?'),
  story('Counting in threes','Asha jumps along a number line from 0, three steps at a time: 3, 6, 9, 12, …','Will she ever land on 20? How can you tell without jumping?'),
  story('The quick checker','Dev has 246 stickers. He wants to know whether they share equally among 2, 3, 4, 5, 9 or 10 friends, without doing every division.','Which friends can share them equally?'),
  story('Only one rectangle','Asha has 13 square tiles. However she arranges them, she can make only one rectangle: a single long row. With 15 tiles, she can make two different rectangles.','What is special about 13?'),
 ],
 'hcf-lcm':[
  story('A packing puzzle with sixty counters','Asha splits 60 counters into 6 equal groups of 10. Then she keeps breaking the group sizes into smaller factors.','When can she stop splitting a factor?'),
  story('Ribbons for a celebration','Dev has ribbons 24 cm and 36 cm long. He wants the longest equal pieces that leave no ribbon unused.','What length could every piece have?'),
  story('Two frogs on a number line','A gold frog jumps 4 steps at a time and a navy frog jumps 6 steps at a time. Both start at 0.','On which number will they first land together?'),
 ],
 fractions:[
  story('Sharing a snack fairly','Asha cuts a snack into 8 equal pieces. She puts 3 pieces on Dev’s plate and leaves the other pieces on the tray.','What fraction of the whole snack is on Dev’s plate? Why must the pieces be equal?'),
  story('Two portions on one tray','Dev takes 1/3 of a snack and Asha takes 1/4 of the same-sized snack. They redraw the whole using 12 equal parts.','How many twelfths have they taken altogether?'),
 ],
 decimals:[
  story('Colouring a hundred-square board','Asha has a board with 100 equal squares. She colours 37 of them for a class design.','How can hundredths describe the part she has coloured?'),
  story('Checking the change','Dev buys one item for ₹12.50 and another for ₹7.75. He lines up the rupees and paise before adding.','Why should the decimal points stay in the same column?'),
 ],
 ratio:[
  story('Beads for a bracelet','Asha chooses 3 red beads and 5 blue beads. She wants to describe the colours without losing which colour comes first.','What does a red-to-blue ratio of 3:5 tell you?'),
  story('The identical pens','One pen costs ₹9. Dev lists the prices of 1 pen, 2 pens and 3 pens, all at the same price per pen.','How does the total change when the number of pens doubles?'),
 ],
 percentages:[
  story('A quarter of the class board','Dev colours 25 squares on a board divided into 100 equal squares. Asha says he has coloured one quarter.','How could you say the same thing as a percentage?'),
  story('The sale-price label','A school bag is marked ₹500 with a 20% discount. Asha wants to know the saving before she checks the price to pay.','What is 20 out of every 100 rupees? How does that help with ₹500?'),
 ],
 'powers-roots':[
  story('A square of tiles','Asha lays 5 rows of tiles, with 5 tiles in every row. The finished design is a square.','Why can we write its tile count as 5²?'),
  story('Building a cube','Dev builds a solid cube with 3 small cubes along each edge. Every layer is a 3-by-3 square.','How many small cubes fill it? How does a cube root take you back to the edge length?'),
 ],
 algebra:[
  story('Mystery boxes at the craft table','Asha has 3 identical closed boxes and 2 loose counters. Each box contains the same unknown number of counters.','If one box holds x counters, how could you write the total?'),
  story('Combining the mystery boxes','Dev brings 2 identical boxes. Asha brings 3 more of the same boxes and 3 loose counters.','Why can the box terms be combined while the loose counters stay separate?'),
 ],
 equations:[
  story('The balanced scales','An unknown amount and 5 units balance 12 units on the other side of Asha’s scales. She wants to uncover the unknown amount.','What must she remove from both sides to keep the balance?'),
  story('The notebook bill','Dev buys 3 notebooks at the same price and a cover costing ₹4. His total is ₹25.','What does x represent, and how can the bill become an equation?'),
 ],
 angles:[
  story('Opening the folding fan','Asha opens a fan through a 60° turn. She compares it with a square corner, which is a right angle.','Is the turn smaller or larger than a right angle?'),
  story('A road crosses parallel tracks','Dev draws two parallel tracks crossed by one straight road. He measures an angle of 65° at the first crossing.','Which angle at the other crossing has the matching position?'),
 ],
 shapes:[
  story('A triangular pennant','Asha makes a triangular pennant with angles of 50° and 60° at its lower corners. The top corner still needs a label.','What must the three angles add up to?'),
  story('A rectangular noticeboard','Dev builds a noticeboard 8 units wide and 4 units high. He checks its corners and compares opposite sides.','What properties make his four-sided frame a rectangle?'),
 ],
 symmetry:[
  story('Folding a paper decoration','Asha folds a paper shape along the dashed line. The two halves lie exactly on top of each other.','What would fail to match if the fold were not a line of symmetry?'),
  story('Sharing a strip exactly in half','Dev marks a straight strip AB, 8 cm long. He uses equal compass openings from both ends to locate a halfway line.','Why should points equally far from A and B lie on the perpendicular bisector?'),
 ],
 'area-perimeter':[
  story('The school garden','Asha plans a garden 7 units long and 4 units wide. She needs a fence around its edge and tiles to cover its surface.','Which measurement tells her the fence length, and which tells her the covering?'),
  story('A triangular piece of cloth','Dev cuts a triangular cloth with a 10 cm base and a perpendicular height of 6 cm. He compares it with a rectangle of the same base and height.','Why is the triangle’s area half the rectangle’s area?'),
 ],
 solids:[
  story('Exploring a cube-shaped box','Asha traces the flat faces, joins and corners of a cube-shaped gift box before opening it.','What is the difference between a face, an edge and a vertex?'),
  story('Filling it or wrapping it?','Dev has a cube-shaped box with 5 cm edges. He wants to fill the inside, then wrap the outside with paper.','Why do volume and surface area answer two different questions?'),
 ],
 'data-chance':[
  story('The class book trolley','Asha records 4 returned books on Monday, 7 on Tuesday and 5 on Wednesday. She draws one bar for each day.','What can you compare at a glance before calculating a total or an average?'),
  story('One counter from a bag','Dev puts 3 red counters and 2 blue counters in a bag. He mixes them so that each counter is equally likely to be picked.','How can you describe the chance of picking a red counter?'),
 ],
 'rational-numbers':[
  story('Below the water marker','Asha uses zero as the marker on a water gauge. A drop of three quarters of a unit is recorded as −3/4.','What does three quarters describe, and what extra information does the minus sign give?'),
  story('Two changes in the water level','The water level first changes by −2/3 of a unit, then rises by 5/6 of a unit. Dev wants one number for the overall change.','How can sixths help him combine the two signed fractions?'),
 ],
 'real-numbers':[
  story('Two square floor plans','Dev draws one square with area 49 square units and another with area 50 square units. He tries to write each side length exactly.','Why is one side length a whole number while the other involves an irrational root?'),
  story('Matching pieces in a model','Asha joins a strip of length 3√2 to one of length 4√2. Both are built from the same √2-sized unit.','Why can she combine these lengths? What changes when roots appear in a denominator?'),
 ],
 identities:[
  story('Making the garden bigger','A square garden has side a. Dev extends its length and width by b, splitting the new square into four regions.','Where can you see a², two copies of ab, and b²?'),
  story('Finding a rectangle in an expression','Asha knows the area of a rectangle is x² + 7x + 12. She splits 7x into 3x and 4x to look for matching edges.','Can reversing multiplication reveal two side lengths?'),
 ],
 'coordinate-basics':[
  story('Finding the treasure on a map','Starting at the origin of a grid map, Dev moves 3 units right and then 2 units up. Asha marks his destination.','Why does the order in the pair (3,2) matter?'),
  story('A machine with one extra token','A game machine gives Asha twice her input plus one token. She plots input as x and output as y.','How do (0,1), (1,3) and (2,5) fit the same rule?'),
 ],
 'linear-pairs':[
  story('The two mystery collections','Asha and Dev have 11 counters altogether. Asha has 3 more than Dev. They want to discover each collection without guessing every possibility.','How can both conditions be true at the same time?'),
  story('Two receipts, one answer','Two pens and a notebook cost ₹44. One of the same pens and one of the same notebooks cost ₹32.','What remains when you subtract the second receipt from the first?'),
 ],
 'quadratic-foundations':[
  story('A small rectangular garden','Dev wants a rectangular garden with perimeter 10 units and area 6 square units. He calls one side x, so the other is 5 − x.','How does the area condition become an equation containing x²?'),
  story('Rows of seats for the show','The first row has 5 seats. Each new row has 4 more seats than the row before it. Asha records 5, 9, 13, 17…','Can she find a later row without writing every earlier term?'),
  story('An equation that will not factorise','Dev tries to solve 2x² − 7x + 3 = 0 for a garden plan. Then he meets x² + 4x + 1 = 0, where no pair of whole numbers works.','Is there one method that works for every quadratic equation?'),
 ],
 'coordinate-distance':[
  story('A shortcut across the park','On a grid map, Dev walks from A(1,1) to B(5,4): 4 units across and 3 up. Asha draws a straight shortcut.','How does a right triangle help you find the shortcut’s length?'),
  story('Meeting halfway','Asha starts at A(−2,1) and Dev at B(6,5) on a grid map. They agree to meet halfway along the straight segment.','Why must their meeting point be halfway in both the horizontal and vertical directions?'),
 ],
 'similarity-trigonometry':[
  story('Enlarging the class pennant','Dev enlarges a right-triangle pennant with sides 3, 4 and 5. Every side of the new pennant is twice as long.','Which lengths become 6, 8 and 10, and which features stay the same?'),
  story('Looking from one corner','Asha looks at a 3–4–5 right triangle from the marked angle θ. She names the opposite side, adjacent side and hypotenuse.','Why must you choose the angle before naming the opposite and adjacent sides?'),
  story('A ladder at a special angle','Asha leans a 10 m ladder against a wall so that it makes 60° with the ground. She wants the exact height of the top without measuring.','Which special triangle gives the exact value of sin 60°?'),
 ],
 'circles':[
  story('The round flower bed','Ravi ties a 5 m rope to a peg and walks around it, keeping the rope tight. He marks a round flower bed.','Which part of the circle is the peg, and which part is the rope?'),
  story('A plank across a round pool','A plank of length 8 m lies across a round pool of radius 5 m. A rope hangs from the centre straight down to the middle of the plank.','How far is the plank from the centre of the pool?'),
  story('Seats around a round stage','Meena and Kiran sit at different places on the same side of a round stage. Both look at the two ends of the stage curtain.','Why do they see the curtain at the same angle?'),
  story('A bicycle wheel on the road','A bicycle wheel touches the road at one point. Two straight wires go from a nail outside the wheel and just touch its rim.','Why are the two wires equal in length?'),
 ],
};

/** Stories for the extra concepts added to topics 8–21 of the Grades 5–7 course (including the higher-order concepts). */
const moreStories:Record<string,BasicsStory[]>={
 'estimation':[story('Too good to be true?','Dev says that 48 boxes of 63 pencils make 1924 pencils. Asha checks with easy numbers before she believes him.','Can the answer be smaller than 40 × 60? What does that tell Asha?')],
 'fractions':[story('Two pizzas, two cuts','Asha eats 3 slices of a pizza cut into 4. Dev eats 5 slices of a same-sized pizza cut into 7.','Who eats more pizza? How can you make the slices the same size?'),story('Pocket money','Dev has ₹200. He spends 1/4 of it on a book. Then he spends 1/3 of the money left on a snack.','Is the second spend 1/3 of ₹200? What is left at the end?'),story('The missing total','A class has finished 3/5 of its painting. The painted part covers 24 tiles. Nobody remembers how many tiles there are in all.','How big is one fifth? How can the bar show the whole?')],
 'decimals':[story('The long-jump results','Asha jumps 2.45 m and Dev jumps 2.5 m. Dev thinks he lost because 2.5 has fewer digits.','Who jumped further? How can writing 2.50 help?'),story('Change at the shop','A pen costs one quarter of a rupee more than ₹5. Dev wants to write the price with a decimal point.','How many paise is one quarter of a rupee? How do you write the price?'),story('The shrinking recipe','A recipe needs 8 cups of rice. Asha makes it with a multiplier of 0.5, and Dev makes it with a multiplier of 1.5.','Who needs more rice than the recipe? Who needs less?')],
 'ratio':[story('Sharing the prize','Asha and Dev win ₹600 in a quiz. Asha answered 2 questions and Dev answered 3, so they share in the ratio 2 : 3.','Into how many equal parts should the money be cut?'),story('Two bags of rice','The shop sells rice in a 2 kg bag for ₹130 and a 5 kg bag for ₹310. Dev’s mother asks which is the better deal.','How can the price of 1 kg help you decide?'),story('New children join','A dance class has 10 boys and 15 girls. Five more boys and five more girls join on Monday.','Is the ratio of boys to girls still 2 : 3? How can you check?')],
 'percentages':[story('The bus fare','The bus fare rises from ₹80 to ₹100. Asha says it went up by 20% because 20 is 20% of 100.','Which amount should the ₹20 rise be compared with?'),story('The sale price','A bag costs ₹480 in a 20% off sale. Dev wants to know the price before the sale. He first adds 20% of ₹480.','Is ₹480 the 100% amount or the 80% amount? What is the price before the sale?'),story('Up, then down','A game costs ₹100. In May its price goes up by 20%. In June the shop cuts the new price by 20%.','Is the June price back to ₹100? Why or why not?')],
 'powers-roots':[story('Folding paper','Asha folds a sheet of paper in half again and again. Each fold doubles the number of layers.','After 3 folds and then 4 more folds, how many layers are there? How can exponents show it?'),story('The square garden','Dev has 50 square tiles. He wants to lay them in the largest complete square he can.','How many tiles long is the side of that square? How many tiles are left?'),story('The rumour','Asha tells 2 friends a secret. Each of them tells 2 more friends the next hour, and so on.','How many new people hear it in the 10th hour? Is that more than 1000?')],
 'algebra':[story('The taxi fare','A taxi charges ₹50 to start and ₹12 for each km. The fare for k km is 50 + 12k rupees.','What is the fare for 8 km? What does the letter k stand for?'),story('Matchstick squares','Dev builds squares in a row using matchsticks. One square needs 4 sticks and two squares need 7.','How many sticks will 10 squares need? Can you find a rule?'),story('Two phone plans','Plan A costs ₹5 plus ₹2 a day. Plan B costs ₹1 plus ₹3 a day. The cost for x days is 2x + 5 and 3x + 1.','Which plan is cheaper for a short time? When do the plans cost the same?')],
 'equations':[story('Two equal parcels','Asha has 5 equal bags of marbles and 3 loose marbles. Dev has 2 bags of the same size and 15 loose marbles. They have the same number of marbles.','How many marbles are in one bag? What can you remove from both sides?'),story('Three equal teams','Three teams each have x children plus 2 helpers. Altogether there are 21 people.','What equation shows this? How many children are in each team?'),story('The three house numbers','Three houses next to each other have consecutive numbers. The numbers add to 72.','What are the house numbers? What letter would you use for the first one?')],
 'angles':[story('The folding ruler','A folding ruler opens on a table. One angle on the straight edge is 30° more than twice the other.','What do the two angles add up to? Can you find them?'),story('The railway track','Two rails of a railway track are parallel. A straight road crosses them at an angle of 70°.','What angle does the road make with the second rail? Which angles are equal?'),story('Time for tea','Asha’s grandmother says tea is ready when the clock hands make an angle of 75°. The clock shows half past three.','Is tea ready? How far does each hand turn in one minute?')],
 'shapes':[story('Three sticks','Dev has sticks of 3 cm, 4 cm and 8 cm. He tries to join them into a triangle.','Can the two short sticks reach across the long one? Why not?'),story('The garden path','Asha walks round a five-sided garden. At every corner she turns before walking along the next side.','What do the five inside angles of the garden add up to? How can triangles help?'),story('The roof frame','A carpenter builds a roof frame shaped like an isosceles triangle. The angle at the top is 40°.','What are the two angles at the bottom? How do you know they are equal?')],
 'symmetry':[story('The rangoli','Asha draws a rangoli in the shape of a regular hexagon. She wants to fold her paper so the design matches exactly.','In how many different ways can she fold it?'),story('The windmill','A toy windmill has 4 identical blades. Dev turns it slowly and watches when it looks the same again.','After what angle does it look the same? How many times in a full turn?'),story('The treasure map','A treasure map is folded along a straight river, the x-axis. A drawn tree at (3, 2) leaves an ink mark on the other half.','Where is the ink mark? How far is it from the river?')],
 'area-perimeter':[story('The bicycle wheel','Dev’s bicycle wheel has a radius of 35 cm. He wants to know how far the bicycle moves when the wheel turns once.','What part of the circle touches the road in one turn?'),story('The garden path','The school garden is 20 m by 12 m. The head teacher wants a path 1 m wide all round it, outside the garden.','What area of paving is needed? Can you use a big rectangle and a small one?'),story('The goat pen','Asha has 24 m of fence to make a rectangular pen for her goats. She wants as much grass inside as possible.','Which shape of rectangle gives the most grass?')],
 'solids':[story('Wrapping a gift','Asha wraps a box 5 cm long, 4 cm wide and 3 cm high. She wants to buy just enough paper.','How many faces does the box have? Which faces are the same size?'),story('The fish tank','Dev buys a fish tank 50 cm long, 30 cm wide and 40 cm high. The label says the tank holds 60 litres.','Is the label right? How many cubes of 1 cm would fill the tank?'),story('The giant dice','A shop makes a giant dice with edges 2 times as long as a normal dice.','How much more paint does it need? How much more plastic does it need?')],
 'data-chance':[story('The class sports survey','Asha asks 30 classmates which game they like best. She wants to show the results as a pie chart.','What angle should cricket get if 12 children chose it?'),story('Who is more reliable?','Two cricketers both average 7 runs an over in five overs. The coach must pick one for the final over.','Should he look only at the averages? What else can help?'),story('The coin challenge','Dev tosses a coin 10 times and gets 7 heads. He says the coin must be unfair.','Is 10 tosses enough to decide? What might happen in 1000 tosses?')],
};
for(const [slug,list] of Object.entries(moreStories))basicsStories[slug].push(...list);
// The checkpoint level is a test only: it has no concepts, so it has no stories.
basicsStories['checkpoint-basics']=[];

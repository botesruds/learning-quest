/* Algebra Unit 3: mistake notes for wrong choices. When Oliver picks a wrong choice in a why, method or check question
   (or a wrong fix in a spot-the-mistake question), he sees the note for that exact choice instead of "Not quite".
   Each note says why the choice is tempting and why it's wrong, without giving the right answer away, so his second try is his own.
   Keyed by topic id, then by the choice's own words. "question words|choice words" is used when the same words appear in two questions.
   Written 1 December 2026 for Rudi to check. Days 4, 7 and 8 (Oliver's weak spots) first. */
const N = {};

/* Day 4: writing expressions from words */
N[4] = {
  "3 + n": "\"Three more than twice a number\" starts with twice the number. Where did the doubling go?",
  "2n − 3": "\"More than\" means add, not take away.",
  "Kai writes \"n less than 8\" as n − 8. What is the best way for him to check?|Count the words: \"n less than 8\" starts with n, so n goes first": "The order of the words isn't the order of the sum. What could Kai do with a real number?",
  "Put the letter first, because letters always go first": "Letters don't always go first. \"n less than 8\" starts with 8. A real number would show him.",
  "Ali writes '5 less than n' as 5 − n. What's the mistake?|None: you read it in order, so the 5 comes first": "Try it with a number. If n = 12, \"5 less than 12\" is 7. What does 5 − 12 give?",
  "Ali writes '5 less than n' as 5 − n. What's the mistake?|It should be 5n, because the 5 goes with the n": "5n means 5 lots of n. \"Less than\" is about taking away, not multiplying.",
  "2n + 3": "2n + 3 doubles first and adds afterwards. Here the adding has to happen first, so it needs to be kept together.",
  "n + 6": "This adds 6 to n. Doubling has to double the whole thing, n and the 3 together.",
  "Is 3n + 4 the same as 3(n + 4)?|Yes": "Try n = 1 in both. 3 × 1 + 4 and 3 × (1 + 4): do they give the same number?",
  "4 more than a pen": "\"4 more than\" would be p + 4. Letters and numbers stuck together, like 4p, multiply.",
  "Pens cost p dirhams each. What does 4p mean?|4 pens plus p dirhams": "4p is one thing, not two. Stuck together means multiply: 4 × p.",
  "6n": "6n means 6 lots of n, which is multiplying. Sharing makes each part smaller.",
  "6/n": "This shares 6 between n people. The question shares n between 6.",
};

/* Day 1: a letter is a number we don't know yet */
N[1] = {
  "In one problem, can n mean 3 on one line and 7 on the next line?|Yes": "Inside one problem, a letter is the name of one number. If n were 3 and 7 at once, the problem wouldn't make sense.",
  "Never": "Different letters can still hold the same number, like two different bags that both happen to hold 4 marbles.",
  "Only if a = 1": "There's nothing special about 1. a and b can both be 7, or both be 20.",
  "Which one means 'a number plus 5'?|5n": "5n means 5 lots of n, which is multiplying. \"Plus 5\" adds.",
  "n5": "Algebra doesn't write the number after the letter. \"Plus 5\" needs a + sign.",
  "A bag holds n marbles. Mia says 'n is always 5'. Is she right?|Yes": "n can be any number. It depends on the problem.",
  "666": "That writes 6 three times in a row. n + n + n means add: 6 + 6 + 6.",
  "9": "That's 6 + 3. There are three n's, and each one is 6.",
  "Two bags in the same problem are both labelled n. Why must they hold the same number of marbles?|Every bag holds the same amount, in any problem at all": "Bags in different problems can hold different amounts. It's the matching letter that matters.",
  "Two bags in the same problem are both labelled n. Why must they hold the same number of marbles?|n is a name for 5, so both bags must hold exactly 5 marbles": "n can be any number. It depends on the problem.",
  "n = 4 − 11": "That takes 11 away from 4. The bag and the 4 make 11, so take the 4 away from the 11.",
  "n = 11 × 4": "Multiplying doesn't undo adding. What undoes + 4?",
  "A bag and 6 loose marbles make 20 marbles. What is the best first move to find what's in the bag?|Add 6 to 20, to count all": "Adding makes it bigger, but the bag holds less than 20. Take the 6 loose marbles off.",
  "A bag and 6 loose marbles make 20 marbles. What is the best first move to find what's in the bag?|Divide 20 by 6": "Nothing was multiplied. The 6 marbles were added to the bag, so take them away.",
  "Tom says x must be bigger than 5 \"because x is near the end of the alphabet\". Is he right?|Yes: letters near the end stand for bigger numbers": "Letters are just names. Where a letter is in the alphabet tells you nothing about its size.",
  "Tom says x must be bigger than 5 \"because x is near the end of the alphabet\". Is he right?|Yes: x is the tenth letter used, so it's 10": "x can be any number. It depends on the problem.",
};

/* Day 2: 3n means 3 lots of n */
N[2] = {
  "'3n is bigger than n + 3.'|Always true": "Try n = 1: 3n = 3 and n + 3 = 4. So it isn't always.",
  "'3n is bigger than n + 3.'|Never true": "Try n = 10: 3n = 30 and n + 3 = 13. So sometimes it is.",
  "'5n means 5 lots of n.'|Sometimes true": "A number touching a letter always means multiply. 5n is always 5 × n.",
  "'5n means 5 lots of n.'|Never true": "5n is how algebra writes 5 × n. It's always 5 lots of n.",
  "He added instead of subtracting": "Nothing was subtracted. Look at what n² means: n × n.",
  "Nothing, he's right": "Check it: n² means n × n, so 4 × 4.",
  "x + y": "Letters next to each other multiply, they don't add.",
  "x then y as a two-digit number": "Algebra never sticks letters together as digits. Next to each other means multiply.",
  "3n and n + 3": "Work them out with n = 2: 3 × 2 = 6, and 2 + 3 = 5.",
  "n + 1 and 2n": "Work them out with n = 2: 2 + 1 = 3, and 2 × 2 = 4.",
  "Why is 3n not the same as n + 3?|They are the same: both put 3 and n together": "Try n = 10: 3n = 30, but n + 3 = 13. Different answers, so they can't be the same.",
  "Why is 3n not the same as n + 3?|3n is always the bigger one, because it multiplies": "Try n = 1: 3n = 3, but n + 3 = 4.",
  "n² = 5 + 5 = 10": "That's adding. n² means n multiplied by itself.",
  "n² = 2 × 5 = 10": "That's 2n. n² means n × n.",
  "a = 3 and b = 4. What does 2ab mean?|2 + 3 + 4, which is 9": "Letters and numbers stuck together multiply, they don't add.",
  "The number 234": "In algebra, 2ab is not a three-digit number. Stuck together means multiply.",
};

/* Day 3: negative numbers */
N[3] = {
  "6 − 2": "Taking away a negative turns you round twice. Two turns face you forwards again.",
  "−6 − 2": "The 6 is still positive. Only the bit in the bracket is negative.",
  "Right, to 1": "Subtracting a positive means walking left.",
  "Left, to −1": "Walking left 4 from −3 takes you past −4. Count the steps.",
  "'A negative times a negative is positive.'|Sometimes true": "Same signs always give a positive. Try any two negatives.",
  "'A negative times a negative is positive.'|Never true": "(−2) × (−3) = 6. Same signs give a positive.",
  "Lily says (−4)² = −16. What's wrong?|Nothing: the minus stays in front, so it's −16": "Work it out: (−4) × (−4). Same signs give…?",
  "Lily says (−4)² = −16. What's wrong?|It should be −8, because squared means times 2": "−8 is −4 doubled. Squaring is −4 times itself.",
  "−3": "On a number line, which is further to the left? Further left is smaller.",
  "'Adding a number always makes it bigger.'|Always true": "Try adding a negative: 5 + (−2) = 3, which is smaller.",
  "'Adding a number always makes it bigger.'|Never true": "Adding a positive number does make it bigger: 5 + 2 = 7.",
  "Why does 5 − (−2) give 7?|Two minus signs next to each other always make a minus, so it's 3": "That would give 3. Two minus signs side by side make a plus: − (−2) is + 2.",
  "Why does 5 − (−2) give 7?|You can drop the brackets and add the numbers": "The bracket holds the negative sign. Ignoring it gives 5 − 2 = 3, which is wrong.",
  "− 4 means stay where you are": "Taking away 4 must move you. Which way does subtracting walk?",
  "− 4 means jump straight to 4": "− 4 is a move of 4 steps, not a place to jump to.",
  "6 + 4": "The negative sign in the bracket turns you round. Adding a negative walks left.",
  "−6 − 4": "The 6 stays positive. Only the 4 is negative.",
  "Why is (−3) × (−2) positive?|You always drop the minus signs when multiplying": "Not always. (−3) × 2 = −6 keeps a minus. It depends on whether the signs match.",
  "Why is (−3) × (−2) positive?|It isn't: a negative times anything at all is always negative": "A negative times a negative is positive. Same signs give a positive.",
};

/* Day 5: collecting like terms */
N[5] = {
  "Is 3x + 2y the same as 5xy?|Yes": "x and y are different letters, like apples and bananas. 3 apples + 2 bananas isn't 5 apple-bananas.",
  "'x + x = x²'|Always true": "x + x is 2x, two lots of x. Try x = 3: 3 + 3 = 6, but 3² = 9.",
  "'x + x = x²'|Never true": "Try x = 2: 2 + 2 = 4 and 2² = 4. So it can be true for one number.",
  "4": "The x didn't go away. 4a − 1a leaves some a's.",
  "4a²": "Taking away doesn't make a square. 4 lots of a, take away 1 lot of a.",
  "Jo simplifies 5y − 2 + 3y as 8y + 2. What went wrong?|She added the y's wrongly: it should be 15y": "5y + 3y = 8y is right. Look at the sign in front of the 2.",
  "Jo simplifies 5y − 2 + 3y as 8y + 2. What went wrong?|Nothing: the terms just moved around": "Circle each term with its sign: +5y, −2, +3y. What happened to the −2?",
  "3x and 3y": "Different letters, so not like terms, even with the same number.",
  "x² and 2x": "x² is x × x, a different kind of term from x. Like terms need exactly the same letters and powers.",
  "Why can't 3x + 2y be made any shorter?|You can't add 3 and 2 when letters are there": "Adding 3 + 2 is easy. The reason is about the letters.",
  "Why can't 3x + 2y be made any shorter?|It can: 3x + 2y is 5xy, adding the numbers and joining the letters": "x and y are different letters, so they can't be counted together.",
  "Answer: 10": "3a and 7 aren't like terms, so they can't be added into one number.",
  "Answer: 3a − 7": "Look at the signs: +3 and +4 make +7.",
  "4x − x = 3": "The x doesn't disappear. 4 x's take away 1 x leaves 3 x's.",
  "4x − x = 4": "Taking away x must change the 4x. x on its own means 1x.",
  "7y and 3y²": "y² is y × y, a different kind of term from y.",
  "2 and 3y²": "2 has no letter, so it's only like other plain numbers.",
};

/* Day 6: multiplying and dividing terms */
N[6] = {
  "Tom says 2x × 3x = 6x. What's the mistake?|He should add them: 2x + 3x is 5x": "This is a multiplication, not an add. 2 × 3 = 6 is right; now look at the letters: x × x.",
  "Tom says 2x × 3x = 6x. What's the mistake?|Nothing: the x's stay as one x, so 6x": "Try x = 2: 2x × 3x = 4 × 6 = 24, but 6x = 12. Something is missing.",
  "Is 4a × 2 the same as 8a?|No": "Multiply the numbers: 4 × 2 = 8. The a stays. So it is 8a.",
  "How can you check 18xy ÷ 6x = 3y?|Add back: 6x + 3y should make 18xy": "Adding doesn't undo dividing. What does undo it?",
  "How can you check 18xy ÷ 6x = 3y?|You can't check a division": "You can check any division by multiplying back.",
  "2ab": "There are two a's multiplied, a × a, which is a², not 2a.",
  "ab²": "Count the letters: two a's and one b. Which letter is squared?",
  "Why is a × a written a² and not 2a?|They mean the same thing: two a's together": "Try a = 5: a × a = 25, but 2a = 10.",
  "Why is a × a written a² and not 2a?|Because the 2 has to go up high when it's a times": "Where the 2 sits isn't the reason. 2a means a + a, but a² means a × a.",
  "x × x = x": "x × x is x times itself. Try x = 3: 3 × 3 = 9, not 3.",
  "x × x = 2": "The x doesn't disappear. Try x = 3: 3 × 3 = 9.",
  "What is the best way to simplify 12ab ÷ 4b?|Take 4 away from 12 and keep all the letters": "Dividing isn't taking away. 12 ÷ 4 is how many 4s fit in 12.",
  "What is the best way to simplify 12ab ÷ 4b?|Multiply the numbers, then put all the letters together": "This is a division, so multiplying makes it bigger instead of smaller.",
  "Why does 6n ÷ 3 = 2n?|You take 3 away from 6 and keep the n": "Dividing isn't taking away. 6 ÷ 3 = 2.",
  "Why does 6n ÷ 3 = 2n?|Dividing makes the n vanish, then you have to add it back on": "The n stays. Only the number part is divided.",
};

/* Day 7: expanding a bracket */
N[7] = {
  "3 × 4 = 34": "That's writing 3 and 4 side by side. The 3 has to multiply the 4.",
  "3 × 4 = 4": "The 3 has to visit the 4 too. What is 3 lots of 4?",
  "Answer: 2n − 5": "The 5 has been forgotten. The 2 multiplies everything inside, so the −5 becomes 2 × (−5).",
  "Answer: n − 10": "The first term lost its 2. The 2 multiplies the n as well.",
  "Why is 4(a + 2) equal to 4a + 8 and not 4a + 2?|Only the letter in the bracket gets multiplied by 4": "That's the most common slip. Try a = 1: 4(1 + 2) = 12, but 4 × 1 + 2 = 6. They don't match.",
  "Brackets mean \"do this first\", then you add 2": "The 4 isn't added to anything. 4(a + 2) means 4 lots of the whole bracket.",
  "Ben writes 3(x + 4) = 3x + 4. What's the mistake?|He should have added 3: 3 + x + 4": "There's no adding outside a bracket. A number touching a bracket multiplies.",
  "Ben writes 3(x + 4) = 3x + 4. What's the mistake?|Nothing: the 3 only goes with the x": "Try x = 1. 3(1 + 4) = 15, but 3 × 1 + 4 = 7. Something went wrong.",
  "'2(n + 5) = 2n + 10'|Sometimes true": "Try a few values of n. Does it ever fail? Two lots of (n + 5) is always two n's and two 5's.",
  "'2(n + 5) = 2n + 10'|Never true": "Try n = 1: 2 × 6 = 12, and 2 + 10 = 12. So it is true at least once.",
  "−3x − 6": "Check the second arrow: −3 × −2. Two negatives make…?",
  "3x + 6": "The first term: −3 × x. A negative times a positive is negative.",
  "Why does the area grid work?|It's a trick that only works for small numbers in brackets": "It isn't a trick, it's area. Think about cutting a rectangle into two smaller rectangles.",
  "Why does the area grid work?|Because brackets mean add the numbers inside": "The grid is about multiplying: each box is one side times the other.",
  "4 bags and 2 marbles": "That's 4 bags but only one lot of marbles. Each of the 4 groups has its own 2 marbles.",
  "1 bag and 8 marbles": "The marbles were multiplied but the bag wasn't. 4 lots means 4 bags too.",
};

/* Day 8: substituting values */
N[8] = {
  "3x² = 3 × 2 × 2 × 2": "That's three 2s multiplied, which is 2³. In 3x² only the x is squared.",
  "3x² = 32": "That writes 3 and 2 side by side. The 3 multiplies; it isn't a digit.",
  "= −6": "That's adding (−3) + (−3). Squaring means multiplying the number by itself.",
  "= 6": "That's 3 × 2. Squaring means (−3) × (−3).",
  "Why do we put brackets round a negative number when we substitute, like 2 × (−4)?|Brackets make the answer come out bigger": "Brackets don't change the size of the number. Think about what happens to the minus sign without them.",
  "Why do we put brackets round a negative number when we substitute, like 2 × (−4)?|It doesn't matter: 2 × −4 and 2 − 4 are the same": "Try 2n with n = −4 written without brackets: 2 − 4. Does that look like a multiply?",
  "a = 3. Work out 2a + 4 × a. What do you do first?|Add 2a and 4 first, because they come first": "Adding isn't first. × and ÷ come before + and −.",
  "a = 3. Work out 2a + 4 × a. What do you do first?|Go left to right: 2 × 3, then + 4, then × 3 at the end": "Left to right ignores the order of operations. Multiplying comes before adding.",
  "x = −4. Sam says x² = −16. What's wrong?|Nothing, it's −16": "Work it out: (−4) × (−4). Same signs give…?",
  "x = −4. Sam says x² = −16. What's wrong?|It should be −8, as squaring doubles it": "−8 is −4 doubled. Squaring is −4 times itself.",
  "36": "36 is (3 × 2)², which squares the 3 as well. In 3x² only the x is squared.",
  "Why do we put a substituted negative number in brackets?|Brackets make the number bigger": "Brackets don't change the size of the number. Think about what happens to the minus sign without them.",
  "Why do we put a substituted negative number in brackets?|No reason, it just looks neater": "There is a reason. Without brackets, 2 × −3 can look like 2 − 3.",
  "On a calculator you type −3² and get −9. Why?|The calculator gets negatives wrong": "The calculator is working; it just follows the order of operations. What does it do first, the square or the minus?",
  "On a calculator you type −3² and get −9. Why?|(−3)² really is −9, as the minus always stays": "(−3)² is (−3) × (−3). Same signs give a positive.",
  "2a": "2a is 2 × 5 = 10. Is there a bigger one?",
  "a + 10": "a + 10 is 15. Work out a² as well: 5 × 5.",
};

/* Day 9: every operation has an undo */
N[9] = {
  "Add 5": "Adding makes it even bigger. What brings a × 5 back to where it started?",
  "Subtract 5": "Taking 5 away undoes + 5, not × 5. What is the opposite of multiplying?",
  "Machines: ×3 then +1. Is the undo '÷3 then −1'?|Yes: undo in the same order": "Think of putting on socks then shoes. To undo, the shoes come off first. Undo the last machine first.",
  "Why is dividing like times tables backwards?|It isn't: dividing has its own facts": "Try it: 4 × 7 = 28, and 28 ÷ 4 = 7. They're the same fact read two ways.",
  "Why is dividing like times tables backwards?|Because both of them use the number 4 in the sum": "The 4 in the example isn't the reason. Any times table fact can be read backwards.",
  "10": "That's 3 + 7. The machine added 7, so the input was 7 less than 3.",
  "4": "Close, but 3 − 7 goes below zero. Walk left 7 from 3.",
  "Why does subtracting 5 undo adding 5?|Because subtracting always makes numbers smaller": "Making it smaller isn't why it undoes. Adding 5 then taking 5 away changes nothing.",
  "Why does subtracting 5 undo adding 5?|Subtracting is always the first step in any undo, so it comes first": "There isn't a rule that subtracting comes first. It's about undoing.",
  "Undo the × 3 (divide by 3)": "The × 3 happened first, so it's undone last. Undo the last step first.",
  "A machine does × 3 and then + 4. The output is 19. What do you undo first?|It doesn't matter which one you undo first": "It does matter. Try both ways on 19 and see which gives a whole number that works.",
  "20 + 6 = 26": "The 6 was added, so adding it again goes the wrong way. Undo it.",
  "20 × 2 = 40": "The last thing done was + 6, so undo that first.",
  "− 4": "Taking away undoes adding. What undoes dividing?",
  "÷ 4 again": "Dividing again makes it even smaller. What brings it back?",
};

/* Day 10: = means both sides balance */
N[10] = {
  "Is 4 + 5 = 3 + 6 true?|False": "Work out each side: 4 + 5 and 3 + 6. If they're the same, the scale is level.",
  "No, not allowed": "= works both ways. 7 = x + 2 is just as level as x + 2 = 7.",
  "Why must you do the same thing to both sides?|Because that's the rule teachers give us": "There's a real reason. Think about what happens to a level scale.",
  "Why must you do the same thing to both sides?|To make the numbers smaller, so it's quicker": "Sometimes they get bigger. The point is to keep the scale level.",
  "Someone writes 2 + 3 = 5 + 4 = 9. What's wrong?|Nothing: each step is right, so the whole line is fine": "Check the first = sign: is 2 + 3 the same as 9?",
  "Someone writes 2 + 3 = 5 + 4 = 9. What's wrong?|5 + 4 isn't 9, so the last = is false": "5 + 4 is 9. Look at the first = sign instead.",
  "The scale says x + 3 = 10 and is level. Why can you take 3 off BOTH sides?|Because 3 is small, so the scale hardly moves": "The size doesn't matter. Taking the same off both sides is what keeps it level.",
  "The scale says x + 3 = 10 and is level. Why can you take 3 off BOTH sides?|You only take it off the left, where the 3 is, so the right stays": "Then the right side would be heavier and the scale would tip.",
  "2x = 10": "Adding 1 to the right makes it worse. Take 1 off both sides.",
  "2x + 1 = 8": "The 1 came off the right but not the left.",
  "What does = mean in 3 + 5 = 4 + 4?|\"Work it out and write the answer next\"": "= isn't a \"write the answer\" sign. It says both sides are worth the same.",
  "What does = mean in 3 + 5 = 4 + 4?|The right side is the answer": "Neither side is the answer: 3 + 5 = 8 and 4 + 4 = 8. The sides are the same.",
  "The scale shows 3 bags = 12 marbles. What keeps it level and finds one bag?|Take 3 marbles off the right side": "That would tip the scale. And it doesn't share anything into groups.",
  "The scale shows 3 bags = 12 marbles. What keeps it level and finds one bag?|Add a bag to the right side to match": "That makes it harder, and the scale tips. Think about sharing.",
};

/* Day 11: functions */
N[11] = {
  "5x": "5 is the first output, not the jump. How much do the outputs go up by each time?",
  "x + 3": "The outputs go up by 3 each time, which means × 3, not + 3. Try x = 1: 1 + 3 = 4, not 5.",
  "Can a function give two different outputs for the same input?|Yes": "A function is a machine with one rule. The same input always gives the same output.",
  "8": "Put 8 in: 2 × 8 + 3 = 19, not 13. Try running the machine backwards from 13.",
  "29": "That's 13 run forwards through the machine. Run it backwards to find the input.",
  "Why do you check the rule with another value of x?|It's not needed: one value is enough to prove a rule": "A rule can fit one value by luck. Checking another value makes sure.",
  "Why do you check the rule with another value of x?|To find the jump between the outputs": "You find the jump from the table. Checking comes after you have the rule.",
  "Inputs 1, 2, 3 give outputs 5, 8, 11. Why is the rule \"× 3 then something\"?|Because 3 is the first odd number after 1": "That isn't a reason. Look at how much the outputs go up.",
  "Inputs 1, 2, 3 give outputs 5, 8, 11. Why is the rule \"× 3 then something\"?|Because there are 3 inputs in the table, so you times by 3": "The number of inputs doesn't matter. Look at the jump in the outputs.",
  "Rule: × 7 then + 2": "7 is the first output, not the multiplier. The jump is 2.",
  "Rule: + 2 each time": "That describes the outputs, but a rule turns each input into its output.",
  "You know the rule is × 2 + 3 and the output is 15. How do you find the input?|Put 15 back in the machine: 15 × 2 + 3": "That runs the machine forwards again. To find the input, run it backwards.",
  "You know the rule is × 2 + 3 and the output is 15. How do you find the input?|Divide 15 by 3, as 3 is the number added": "The 3 was added, not multiplied. Undo the last step first.",
};

/* Day 12: one-step equations */
N[12] = {
  "Take away 6": "x already has 6 taken away. Taking another 6 makes it worse.",
  "Divide by 6": "Nothing was multiplied by 6. What undoes − 6?",
  "Sara solves 5x = 35 and gets x = 30. What did she do wrong?|Nothing: 35 − 5 = 30, so x = 30": "Check it: 5 × 30 = 150, not 35.",
  "Sara solves 5x = 35 and gets x = 30. What did she do wrong?|She added 5 instead of taking it away from 35": "She didn't add. 35 − 5 = 30, so she took away. What should she have done?",
  "How can you check x = 4 is right for x + 9 = 13?|Ask someone if they got 4": "You can check it yourself by putting the answer back in.",
  "0.75": "That's 3 ÷ 4. x was divided by 4, so undo it by multiplying.",
  "7": "That's 3 + 4. x was divided by 4, so multiply.",
  "To solve x − 8 = 5, why do you ADD 8?|Because you always add numbers when solving equations": "You don't always add. You do the opposite of what was done to x.",
  "To solve x − 8 = 5, why do you ADD 8?|Because 8 is bigger than 5, so it has to go across": "The size doesn't matter. Adding 8 undoes the − 8.",
  "Solve x ÷ 3 = 6. What's the move?|Divide both sides by 3 again": "x is already divided by 3. Dividing again makes it smaller.",
  "Take 3 from both sides": "Nothing was added. What undoes ÷ 3?",
  "x = 20 × 4": "Multiplying makes it bigger. What undoes × 4?",
  "x = 4 − 20": "Subtracting doesn't undo multiplying. What does?",
  "Solve it again the same way": "That might repeat the same mistake. Put the answer back in.",
  "You solved x + 9 = 14 and got x = 5. What is the best way to check?|Check that 5 is a whole number": "Whole numbers can still be wrong. Put it back in.",
};

/* Day 13: two-step equations */
N[13] = {
  "The × 5": "The × 5 happened first, so it's undone last. Undo the last step first.",
  "Max solves 2x + 6 = 20 by doing 20 ÷ 2 = 10, then 10 − 6 = 4. Is x = 4 right?|Yes: 20 ÷ 2 = 10 and then 10 − 6 = 4": "Check it: 2 × 4 + 6. Is that 20?",
  "'Every two-step equation has a whole-number answer.'|Always true": "Try 2x + 1 = 4: x = 1.5. Answers can be decimals.",
  "'Every two-step equation has a whole-number answer.'|Never true": "Lots do: 2x + 1 = 7 gives x = 3.",
  "3x = 5": "That took 5 away. The 5 was taken away from 3x, so add it back.",
  "x − 5 = 30": "Multiplying 10 by 3 goes the wrong way, and the 5 has to go first.",
  "In 3x + 2 = 17, why do you take away the 2 BEFORE dividing by 3?|Because in maths you must always subtract before you divide": "It isn't always subtraction. You undo the last step first, whatever it is.",
  "In 3x + 2 = 17, why do you take away the 2 BEFORE dividing by 3?|Dividing first would give a negative x": "That isn't the reason. The + 2 was the last thing done to x.",
  "5x = 22 ÷ 3": "The 3 was taken away, so add it back to both sides.",
  "x − 3 = 22 ÷ 5": "The × 5 was done first, so it's undone last.",
  "Multiply both sides by 2": "The + 4 was the last step, so undo that first.",
  "Divide both sides by 4": "The 4 was added, not multiplied.",
};

/* Day 14: multi-step equations */
N[14] = {
  "How can you be sure x = 3 solves 4x + 2 = x + 11?|Solve it again and check you get 3 twice": "Solving again might repeat the same slip. Put 3 into both sides instead and see if they match.",
  "5x + 1 = 2x + 10. Which is a good first move?|Divide both sides by 5": "There are x's on both sides. Get them on one side first.",
  "Add 2x to both sides": "That gives more x's on both sides. Take the smaller number away instead.",
  "7x + 1 = 10": "That added 2x on the left instead of taking it off.",
  "3x = 10": "The + 1 is still on the left. Only the x's moved.",
  "2(x + 3) = 14. Ella says x + 3 = 7. Is that allowed?|No: you must always expand brackets first": "Expanding works too, but you don't have to. Splitting both sides into 2 groups keeps it level.",
  "How can you be sure x = 3 solves 4x + 2 = x + 11?|Check that 3 is a whole number": "Being a whole number doesn't prove it. Put 3 into both sides.",
  "In 5x + 2 = 3x + 10, why take 3x off both sides (not 5x)?|Because 3x is on the right, and the x's must always go over to the left side": "x's can go on either side. Taking the smaller number of x's leaves them on one side, with no negatives.",
  "In 5x + 2 = 3x + 10, why take 3x off both sides (not 5x)?|You can't take 5x away, as there's only 3x on the right": "You could, but it leaves negative x's on the right. Taking 3x is easier.",
  "2x + 6 = 18": "The 2 multiplies the 4, not adds to it: 2 × 4 = 8.",
  "x + 8 = 18": "The 2 must multiply the x too.",
  "Add 4 to both sides": "That doesn't get the x's together. Take x off both sides.",
  "Divide everything by 4": "Get the x's on one side first.",
  "Is 3(x + 2) = 3x + 6 true for every x?|No: it only works when x = 2, as 3 × 4 = 12": "Try x = 5: 3 × 7 = 21 and 15 + 6 = 21. It works for any x.",
  "Is 3(x + 2) = 3x + 6 true for every x?|No: it should be 3x + 2": "The 3 multiplies the 2 as well: 3 × 2 = 6.",
};

/* Day 15: word problems */
N[15] = {
  "x + 4 = 20": "That's only one of the two numbers. Add both: x and x + 4.",
  "'The sum of two numbers is 20. One is 4 more than the other.' Which equation fits?|x + 4 + 4 = 20": "The 4 more belongs to only one of the numbers. Call them x and x + 4.",
  "You solve a problem and get Oliver's age as x = −3. What should you think?|Great, done: the equation gave x = −3": "Check the answer makes sense. Can someone be −3 years old?",
  "You solve a problem and get Oliver's age as x = −3. What should you think?|Ages can be negative if you count back in time": "Ages can't be negative. A negative answer means a mistake somewhere.",
  "Why start with 'Let x be…'?|It's just a habit from old maths books and tests": "There's a reason: your reader needs to know what the letter means.",
  "Why start with 'Let x be…'?|Because teachers like to see it first": "There's a reason: your reader needs to know what the letter means.",
  "3x": "That's x + 2x, two sides. A rectangle has four sides.",
  "2x²": "That's x × 2x, the area. Perimeter adds all four sides.",
  "\"A rectangle is 3 cm longer than it is wide. Its perimeter is 26 cm.\" What should you do first?|Divide 26 by 4, as a rectangle has 4 sides": "That would work for a square, but the sides aren't equal.",
  "\"A rectangle is 3 cm longer than it is wide. Its perimeter is 26 cm.\" What should you do first?|Multiply 26 by 3, because it's 3 cm longer": "Start by naming what you don't know.",
  "4n = 25": "The 7 was taken away, so add it back to both sides.",
  "n − 7 = 100": "The × 4 happened first, so it's undone last.",
  "You solve a word problem and get n = 6. Why write a sentence answer like \"Sam has 6 stickers\"?|Sentences get more marks for neatness and spelling": "It's about answering the actual question.",
  "You solve a word problem and get n = 6. Why write a sentence answer like \"Sam has 6 stickers\"?|Because the teacher can't read n": "The teacher can read n. The question just asked about stickers.",
};

/* Day 16: rearranging formulas */
N[16] = {
  "Why is rearranging like solving an equation?|It isn't: you only rearrange letters": "It uses exactly the same undo moves on both sides. You just keep letters instead of getting a number.",
  "y = 3x + 1. Ana writes x = y/3 − 1. Test with x = 2 (so y = 7). Is she right?|Yes: 7/3 − 1 is 2": "Test it: 7 ÷ 3 − 1 is about 1.33, not 2.",
  "What does 'make r the subject' mean?|Put r at the front of the formula": "The subject is the letter on its own on one side.",
  "What does 'make r the subject' mean?|Find the number r stands for": "Rearranging keeps the letters. You don't get a number.",
  "v = u + at. To make u the subject you…|Divide both sides by a and t": "at is added to u. What undoes + at?",
  "v = u + at. To make u the subject you…|Add t to both sides": "Adding t doesn't get u on its own. Undo the + at.",
  "Why is rearranging like solving an equation?|Both of them give you a number at the end": "Rearranging keeps letters at the end. The moves are the same as solving.",
  "Make a the subject of P = a + b. Why do you subtract b from both sides?|Because P is bigger than b, so b can go": "Size doesn't matter. Subtracting b undoes + b.",
  "Make a the subject of P = a + b. Why do you subtract b from both sides?|Because you always subtract the letters": "You don't always subtract. You do the opposite of what was done.",
  "x = y ÷ 3 − 2": "Undo the last step first: the + 2 comes off before the ÷ 3.",
  "x = y − 2 − 3": "x was multiplied by 3, so undo it by dividing.",
  "Make w the subject of A = l × w.|Take l away from both sides": "l multiplies w, so subtracting doesn't undo it.",
  "Multiply both sides by l": "w is already multiplied by l. Do the opposite.",
  "Because d, s and t are in alphabetical order": "Alphabetical order doesn't matter. It's the undo move.",
  "Why does rearranging d = s × t to t = d ÷ s work?|Because t is always smaller than d, so t goes on its own side": "Size doesn't matter. It's the undo move.",
};

/* Day 17: a rule works for every position */
N[17] = {
  "Why is a rule better than drawing shape 100?|It's prettier and neater than a drawing": "It isn't about looks. Drawing shape 100 would take ages.",
  "Why is a rule better than drawing shape 100?|It isn't better: drawing is more exact": "Imagine drawing 100 shapes and counting every stick. A rule gives the answer straight away.",
  "In the rule 3n + 1 for matchstick squares, what does the 3 mean?|There are 3 squares in each shape": "n is the number of squares. The 3 is about what each square adds.",
  "In the rule 3n + 1 for matchstick squares, what does the 3 mean?|The first shape starts with 3 sticks": "The start is the + 1. The 3 is what each new square adds.",
  "In 3n + 1, what does the + 1 mean?|Add one more square each time it grows": "Squares are counted by n. The + 1 is a stick.",
  "In 3n + 1, what does the + 1 mean?|The first shape in the pattern": "The + 1 is one stick that's in every shape, the one at the start.",
  "Counting is wrong, rules are always right": "A rule is only right if it matches the pattern. Count again, and if it's still 8, the rule needs fixing.",
  "A rule gives shape 2 = 9 sticks, but you count 8. What does that tell you?|Nothing: one wrong shape doesn't matter": "If a rule and the picture disagree, the rule is wrong.",
  "A pattern of squares: 4, 7, 10, 13 matchsticks. Why does \"3 × position + 1\" work for EVERY position?|Because it works for the first shape, so it must work for all the rest": "Working once could be luck. The reason is in how the picture grows.",
  "A pattern of squares: 4, 7, 10, 13 matchsticks. Why does \"3 × position + 1\" work for EVERY position?|Because 3 + 1 = 4, the first number of sticks": "That only explains the first one. Look at what each new square adds.",
  "Tom checks a rule on position 1 only and says it's right. What should he do?|Nothing: one check is enough": "A rule can fit one position by luck. Test it on others.",
  "Tom checks a rule on position 1 only and says it's right. What should he do?|Change the rule a little, just to be safe": "He doesn't know it's wrong yet. Test it first.",
  "Tables seat people: 1 table → 6, 2 tables → 10, 3 tables → 14.|The rule is 6 × tables, as 1 table seats 6": "Try 2 tables: 6 × 2 = 12, but 2 tables seat 10.",
  "The rule is tables + 4": "Try 1 table: 1 + 4 = 5, but 1 table seats 6.",
  "In a pattern, what is the part that \"stays the same\"?|The first picture in the pattern, before anything grows": "The part that stays the same is in every picture, not only the first.",
  "In a pattern, what is the part that \"stays the same\"?|The biggest number in the pattern": "It isn't about size. Look for the bit that's in every picture.",
};

/* Day 18: continuing sequences */
N[18] = {
  "2, 4, 8, … Is the next term definitely 10?|Yes: it adds 2 each time, so 8 + 2 = 10": "It could be + 2 then + 4, or it could be doubling. Three terms don't prove which.",
  "10": "Count the gaps between term 1 and term 3: there are 2, not 3.",
  "'A sequence that goes down must stop at 0.'|Always true": "Sequences can go below zero: 5, 3, 1, −1, −3.",
  "'A sequence that goes down must stop at 0.'|Sometimes true": "A rule doesn't know where zero is. It keeps going: 5, 3, 1, −1, −3.",
  "What is the term-to-term rule for 1, 4, 9, 16?|Add 3 each time: +3, +3, +3": "The first jump is 3, but the next is 5. Check all the jumps.",
  "What is the term-to-term rule for 1, 4, 9, 16?|Multiply by 4 each time": "1 × 4 = 4, but 4 × 4 = 16, not 9. Check every step.",
  "Find the 10th term of 5, 9, 13, 17, …|Multiply the last term, 17, by 10 to reach the 10th term": "17 is the 4th term, not the 1st. And the terms go up by adding.",
  "Find the 10th term of 5, 9, 13, 17, …|Add 10 to the last term, 17": "The jump is 4, not 1. Count how many jumps to the 10th term.",
  "Then: 2, 2": "The sequence doesn't stop. Keep taking 3.",
  "Then: 0, −3": "Count from 2: 2 − 3 = −1, not 0.",
  "Is 50 in the sequence 3, 7, 11, 15, …?|Yes: it goes up forever, so it must reach every number": "Going up forever doesn't mean it hits every number. It jumps by 4.",
  "Is 50 in the sequence 3, 7, 11, 15, …?|Yes: 50 is even, like the jump of 4": "Every term here is odd: 3, 7, 11, 15. 50 is even, so check.",
};

/* Day 19: nth term */
N[19] = {
  "n + 7": "Going up by 7 each time is like the 7 times table, which is 7n.",
  "7": "The nth term needs n in it, so it can give every term.",
  "Is 4n + 1 the same as 5n?|Yes": "Try n = 2: 4 × 2 + 1 = 9, but 5 × 2 = 10.",
  "The nth term is 2n + 5. Is 40 in the sequence?|Yes": "2n + 5 is always odd (even + 5). 40 is even.",
  "How do you check your nth term?|Look at the rule and see if it seems about right to you": "Looking isn't checking. Put in n = 1, 2, 3.",
  "How do you check your nth term?|Add up the terms and compare them": "Adding the terms tells you nothing about the rule. Put in n = 1, 2, 3.",
  "The sequence 7, 10, 13, 16 goes up by 3. Why does its nth term start with 3n?|Because the first term is 3 less than 10": "That's a coincidence. The 3 comes from the jump.",
  "The sequence 7, 10, 13, 16 goes up by 3. Why does its nth term start with 3n?|Because there are 3s in the jump and a 3 in 13, so it's 3n": "The 3s you can see in the numbers don't decide it. Look at the jump.",
  "Each term is 5n + 2": "The jump is 2, so it starts with 2n.",
  "Each term is n + 2": "The jump is 2, so it's 2n, not n.",
  "Work out 4 × 41 + 1": "That finds the 41st term. You want the position that gives 41.",
  "Divide 41 by 4": "Undo the + 1 first.",
};

/* Day 20: quadratic sequences */
N[20] = {
  "1, 4, 9, 16: is this a linear sequence?|Yes": "Linear means the same jump every time. Here the jumps are 3, 5, 7.",
  "3n − 1": "Try n = 3: 3 × 3 − 1 = 8, but the 3rd term is 10.",
  "2n²": "Try n = 1: 2 × 1 = 2 ✓. n = 2: 2 × 4 = 8, but the 2nd term is 5.",
  "How can you tell a sequence involves n²?|It has big numbers that grow fast": "Big numbers can come from any rule. Look at the jumps.",
  "How can you tell a sequence involves n²?|It goes up by the same amount each time, like +3": "That's a linear sequence: the same jump every time. For n², the jumps themselves grow by the same amount.",
  "Is 2n² the same as (2n)²?|Yes": "Try n = 3: 2 × 9 = 18, but 6² = 36.",
  "1, 4, 9, 16, 25: the jumps are 3, 5, 7, 9. Why does that tell you n² is involved?|Because the jumps are all odd numbers, like 3, 5 and 7": "Odd jumps could be anything. What matters is that they grow by the same amount.",
  "1, 4, 9, 16, 25: the jumps are 3, 5, 7, 9. Why does that tell you n² is involved?|Because 25 is a big number at the end": "The size doesn't tell you. Look at how the jumps change.",
  "Each term is 2n² + 2": "Try n = 1: 2 + 2 = 4 ✓. n = 2: 8 + 2 = 10, but the 2nd term is 7.",
  "Each term is n + 3": "The jumps grow, so n² is involved.",
  "Find the nth term of 2, 8, 18, 32.|Find the jump and use that times table": "That works when the jumps are the same. Here they grow.",
  "Find the nth term of 2, 8, 18, 32.|Add 6, then 10, then 14, so the rule is 6n": "The jumps are 6, 10, 14, so they don't stay at 6.",
};

/* Day 22: flowcharts */
N[22] = {
  "Rectangle": "Rectangles do a step, like × 2. Which shape asks a question?",
  "Oval": "Ovals start and end a flowchart.",
  "What makes a flowchart repeat steps?|A big rectangle at the bottom": "Size doesn't matter. What sends you back to an earlier step?",
  "What makes a flowchart repeat steps?|Two outputs at the end of a step": "Two outputs come from a decision. Repeating needs an arrow going back.",
  "A flowchart with no diamonds is just like…|A sequence of numbers": "With no decisions, every input goes through the same steps, like a machine.",
  "An equation": "With no decisions, every input goes through the same steps, like a machine.",
  "Why must an algorithm's steps be exact?|To make it longer, so it looks careful": "Longer isn't better. Exact means nothing is left to guess.",
  "Why must an algorithm's steps be exact?|They don't need to be, as a robot can guess what you mean": "A robot does exactly what it's told. If a step is unclear, it can't guess.",
  "Why must a robot's instructions be exact?|Robots like long instructions with lots of extra words": "It isn't about length. A robot can't guess what you meant.",
  "Why must a robot's instructions be exact?|So the robot works faster and saves power": "Exact steps don't make it faster. They stop it doing the wrong thing.",
  "6 − 5 = 1": "Each step uses the answer from the step before. After × 2 you have 12.",
  "12 + 5 = 17": "The step says − 5, not + 5.",
  "A flowchart asks \"Is the number bigger than 10?\" with Yes and No arrows. What is this box for?|It adds 10 to every number that comes in": "A diamond asks a question. It doesn't change the number.",
  "A flowchart asks \"Is the number bigger than 10?\" with Yes and No arrows. What is this box for?|It ends the flowchart when the number finally reaches 10": "Ovals end a flowchart. A diamond makes a decision.",
};

/* Line Lookout (days 26 to 31): see lines-extra.js */
import { LINE_NOTES } from "./lines-extra.js";
Object.assign(N, LINE_NOTES);

export const NOTES = N;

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
  "Count the letters in the sentence": "Counting letters doesn't tell you anything about the order of a sum. What could Kai do with a real number?",
  "Put the letter first, because letters always go first": "Letters don't always go first. \"n less than 8\" starts with 8. A real number would show him.",
  "None": "Try it with a number. If n = 12, \"5 less than 12\" is 7. What does 5 − 12 give?",
  "It should be 5n": "5n means 5 lots of n. \"Less than\" is about taking away, not multiplying.",
  "2n + 3": "2n + 3 doubles first and adds afterwards. Here the adding has to happen first, so it needs to be kept together.",
  "n + 6": "This adds 6 to n. Doubling has to double the whole thing, n and the 3 together.",
  "Is 3n + 4 the same as 3(n + 4)?|Yes": "Try n = 1 in both. 3 × 1 + 4 and 3 × (1 + 4): do they give the same number?",
  "4 more than a pen": "\"4 more than\" would be p + 4. Letters and numbers stuck together, like 4p, multiply.",
  "4 pens and p": "4p is one thing, not two. Stuck together means multiply: 4 × p.",
  "6n": "6n means 6 lots of n, which is multiplying. Sharing makes each part smaller.",
  "6/n": "This shares 6 between n people. The question shares n between 6.",
};

/* Day 7: expanding a bracket */
N[7] = {
  "3 × 4 = 34": "That's writing 3 and 4 side by side. The 3 has to multiply the 4.",
  "3 × 4 = 4": "The 3 has to visit the 4 too. What is 3 lots of 4?",
  "Answer: 2n − 5": "The 5 has been forgotten. The 2 multiplies everything inside, so the −5 becomes 2 × (−5).",
  "Answer: n − 10": "The first term lost its 2. The 2 multiplies the n as well.",
  "Only the letter gets multiplied": "That's the most common slip. Try a = 1: 4(1 + 2) = 12, but 4 × 1 + 2 = 6. They don't match.",
  "Brackets mean \"do this first\", then you add 2": "The 4 isn't added to anything. 4(a + 2) means 4 lots of the whole bracket.",
  "He should have added 3": "There's no adding outside a bracket. A number touching a bracket multiplies.",
  "Ben writes 3(x + 4) = 3x + 4. What's the mistake?|Nothing": "Try x = 1. 3(1 + 4) = 15, but 3 × 1 + 4 = 7. Something went wrong.",
  "'2(n + 5) = 2n + 10'|Sometimes true": "Try a few values of n. Does it ever fail? Two lots of (n + 5) is always two n's and two 5's.",
  "'2(n + 5) = 2n + 10'|Never true": "Try n = 1: 2 × 6 = 12, and 2 + 10 = 12. So it is true at least once.",
  "−3x − 6": "Check the second arrow: −3 × −2. Two negatives make…?",
  "3x + 6": "The first term: −3 × x. A negative times a positive is negative.",
  "It's just a trick": "It isn't a trick, it's area. Think about cutting a rectangle into two smaller rectangles.",
  "Because brackets mean add": "The grid is about multiplying: each box is one side times the other.",
  "4 bags and 2 marbles": "That's 4 bags but only one lot of marbles. Each of the 4 groups has its own 2 marbles.",
  "1 bag and 8 marbles": "The marbles were multiplied but the bag wasn't. 4 lots means 4 bags too.",
};

/* Day 8: substituting values */
N[8] = {
  "3x² = 3 × 2 × 2 × 2": "That's three 2s multiplied, which is 2³. In 3x² only the x is squared.",
  "3x² = 32": "That writes 3 and 2 side by side. The 3 multiplies; it isn't a digit.",
  "= −6": "That's adding (−3) + (−3). Squaring means multiplying the number by itself.",
  "= 6": "That's 3 × 2. Squaring means (−3) × (−3).",
  "Brackets make the answer bigger": "Brackets don't change the size of the number. Think about what happens to the minus sign without them.",
  "It doesn't matter at all": "Try 2n with n = −4 written without brackets: 2 − 4. Does that look like a multiply?",
  "Add 2a and 4 first": "Adding isn't first. × and ÷ come before + and −.",
  "Go left to right: 2 × 3 + 4, then × 3": "Left to right ignores the order of operations. Multiplying comes before adding.",
  "x = −4. Sam says x² = −16. What's wrong?|Nothing": "Work it out: (−4) × (−4). Same signs give…?",
  "It should be −8": "−8 is −4 doubled. Squaring is −4 times itself.",
  "36": "36 is (3 × 2)², which squares the 3 as well. In 3x² only the x is squared.",
  "Brackets make it bigger": "Brackets don't change the size of the number. Think about what happens to the minus sign without them.",
  "No reason": "There is a reason. Without brackets, 2 × −3 can look like 2 − 3.",
  "The calculator is broken": "The calculator is working; it just follows the order of operations. What does it do first, the square or the minus?",
  "(−3)² really is −9": "(−3)² is (−3) × (−3). Same signs give a positive.",
  "2a": "2a is 2 × 5 = 10. Is there a bigger one?",
  "a + 10": "a + 10 is 15. Work out a² as well: 5 × 5.",
};

export const NOTES = N;

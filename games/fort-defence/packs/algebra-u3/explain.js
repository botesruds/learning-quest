/* Algebra Unit 3: "Explain it back" prompts, one per day, shown at the end of a repair (js/day.js, after the last
   repair question). He finishes a sentence in his own words. A free keyword check looks for the key ideas; a missing idea
   gets a hint and one more try; then (within the daily cap) the writing coach reads it. Trying always counts: a miss
   never blocks him, and his answer is kept for the grown-ups. Same format as science's EXPLAIN (js/think.js ExplainCard):
   must = key ideas, each a list of words or phrases (any one counts) plus the hint shown when it is missing.
   Written 1 December 2026. */
const I = (w, hint) => ({ w, hint });
import { LINE_EXPLAIN } from "./lines-extra.js";
export const EXPLAIN_BACK = {
  1: { q: "What does a letter like n mean in algebra?", starter: "A letter like n means", model: "A letter like n means a number we don't know yet. In one problem it always stands for the same number.",
       must: [I(["number", "amount", "value"], "What kind of thing does the letter stand for?"), I(["don't know", "dont know", "unknown", "not know", "mystery", "any", "can change", "varies"], "Do we know what the number is yet?")] },
  2: { q: "What is the difference between 3n and n + 3?", starter: "3n means", model: "3n means 3 lots of n, or 3 × n. n + 3 means n with 3 more added on.",
       must: [I(["times", "×", "lots", "multiply", "multiplied", "groups"], "What does a number stuck to a letter mean?"), I(["add", "plus", "more", "+"], "What does n + 3 do to n?")] },
  3: { q: "Why is 5 − (−2) the same as 5 + 2?", starter: "Taking away a negative", model: "Taking away a negative is the same as adding, like taking away a debt makes you richer. So 5 − (−2) = 7.",
       must: [I(["add", "plus", "+", "more", "richer", "up", "right"], "Does taking away a negative make the answer bigger or smaller?")] },
  4: { q: "How do you turn words like 'Oliver has m dirhams and spends 6' into algebra?", starter: "First I", model: "First I try it with a real number, like 10 − 6. Then I swap the number for the letter, so it's m − 6.",
       must: [I(["number", "10", "real"], "What could you try first, instead of the letter?"), I(["swap", "replace", "put", "change", "letter", "m"], "Then what do you do with the letter?")] },
  5: { q: "Why can 3x + 2x be simplified, but 3x + 2y can't?", starter: "You can only add terms that", model: "You can only add terms that are the same kind, with the same letter. 3x and 2x are both x's, so they make 5x, but x's and y's stay apart.",
       must: [I(["same", "like", "alike", "match"], "What must be true about the terms you add?"), I(["letter", "x", "y", "kind", "type"], "What do you look at to tell if they're the same kind?")] },
  6: { q: "How do you work out 3a × 4b?", starter: "I multiply", model: "I multiply the numbers together, 3 × 4 = 12, and the letters together, a × b = ab. So it's 12ab.",
       must: [I(["number", "3 × 4", "3x4", "3 x 4", "12"], "What do you do with the numbers?"), I(["letter", "ab", "a × b", "a and b"], "And with the letters?")] },
  7: { q: "How do you expand 3(x + 4)?", starter: "The 3 outside the bracket", model: "The 3 outside the bracket multiplies every term inside, so 3 × x and 3 × 4. That gives 3x + 12.",
       must: [I(["every", "each", "both", "all", "everything"], "Which terms inside does the 3 multiply?"), I(["multipl", "times", "×", "lots"], "What does the 3 do to them?")] },
  8: { q: "How do you find 2x² when x = −3?", starter: "I put", model: "I put −3 in a bracket where x was, so 2 × (−3)². Then I do the power first: (−3)² = 9, so the answer is 18.",
       must: [I(["bracket", "box", "("], "How do you keep the minus sign with its number?"), I(["power", "square", "²", "first", "9"], "Which part do you work out first?")] },
  9: { q: "To undo 'times 2, then add 3', what do you do?", starter: "I undo", model: "I undo the last step first with the opposite: subtract 3, then divide by 2.",
       must: [I(["last", "reverse", "backwards", "back", "end"], "Which step do you undo first?"), I(["opposite", "inverse", "subtract", "minus", "take away", "divide", "÷"], "What do you use to undo each step?")] },
  10: { q: "What does the = sign mean?", starter: "The = sign means", model: "The = sign means both sides are worth the same, like a balanced scale. If you do the same to both sides, it stays balanced.",
       must: [I(["same", "equal", "balance", "worth"], "What is true about the two sides?")] },
  11: { q: "How do you find the rule from an input-output table?", starter: "I look at", model: "I look at how much the output jumps each time. That's what you times by. Then I work out what to add or take away to fix the start.",
       must: [I(["jump", "goes up", "difference", "gap", "increase", "pattern"], "What do you look at in the outputs?"), I(["times", "×", "multiply", "add", "plus", "subtract", "fix"], "What does that tell you about the rule?")] },
  12: { q: "How do you solve x + 7 = 12, and how do you check it?", starter: "I", model: "I take 7 from both sides, so x = 5. Then I check by putting 5 back in: 5 + 7 = 12.",
       must: [I(["both sides", "take", "subtract", "minus", "undo", "opposite", "cover"], "How do you get x on its own?"), I(["check", "put", "back", "substitute", "5 + 7"], "How do you know it's right?")] },
  13: { q: "How do you solve 3x + 4 = 19?", starter: "First I", model: "First I take away 4 from both sides, so 3x = 15. Then I divide by 3, so x = 5.",
       must: [I(["4", "take away", "subtract", "minus", "last"], "What do you undo first?"), I(["divide", "÷", "3"], "Then how do you get x on its own?")] },
  14: { q: "How do you solve 5x + 2 = 3x + 10?", starter: "First I", model: "First I take 3x off both sides, so there are x's on one side only: 2x + 2 = 10. Then I solve it as normal, so x = 4.",
       must: [I(["3x", "x's", "xs", "letters", "one side"], "What do you get rid of first?"), I(["both sides", "each side"], "Where do you do it?")] },
  15: { q: "How do you turn a word problem into an equation?", starter: "First I", model: "First I choose a letter for the thing I don't know. Then I write what the story says as an equation, solve it, and check the answer with the story.",
       must: [I(["letter", "unknown", "x", "bar", "draw"], "What do you start with for the thing you don't know?"), I(["check", "story", "makes sense", "solve"], "What do you do at the end?")] },
  16: { q: "How do you rearrange A = l × w to make l the subject?", starter: "I", model: "I divide both sides by w, the same move I'd use with numbers, so l = A ÷ w.",
       must: [I(["divide", "÷", "/"], "Which move undoes × w?"), I(["both sides", "same move", "numbers", "each side"], "Where do you do it?")] },
  17: { q: "Why is a rule for a pattern better than counting on?", starter: "A rule", model: "A rule lets you jump straight to any shape, like shape 100, without working out all the shapes before it.",
       must: [I(["any", "jump", "straight", "100", "big", "far"], "Which shapes can a rule find?"), I(["without", "quicker", "faster", "don't have to", "not count", "no counting"], "What does it save you doing?")] },
  18: { q: "How do you find the next term in a sequence?", starter: "I look at", model: "I look at the gaps between the terms. If the gap is the same each time, I add it again.",
       must: [I(["gap", "difference", "jump", "how much", "goes up", "goes down"], "What do you look at between the terms?")] },
  19: { q: "How do you find the nth term of 5, 9, 13, 17?", starter: "The gap is 4, so", model: "The gap is 4, so the rule has 4n. Then I compare with the 4 times table (4, 8, 12): each term is 1 more, so it's 4n + 1.",
       must: [I(["4n", "times table", "4 times", "× 4", "x 4"], "What does the gap of 4 give you?"), I(["1", "one more", "add", "adjust", "zero", "compare"], "How do you fix the difference?")] },
  20: { q: "How can you tell a sequence has n² in it?", starter: "I compare it with", model: "I compare it with the square numbers 1, 4, 9, 16. If it's always a bit more, less or double, the rule has n² in it.",
       must: [I(["square", "1, 4, 9", "n²", "n2"], "Which numbers do you compare it with?")] },
  22: { q: "How do you follow a flowchart with a loop?", starter: "I follow", model: "I follow the arrows one box at a time and write the number after each box. At a yes/no question I go the way the answer says, and I repeat until it says stop.",
       must: [I(["arrow", "box", "step", "order", "one at a time"], "How do you move through it?"), I(["yes", "no", "question", "repeat", "again", "until", "loop", "stop"], "What do you do at a diamond?")] },
  ...LINE_EXPLAIN,
};

# Why Do First-Grade Queue Problems Trip Children Up?

My daughter is in first grade this year. Her earlier math lessons went smoothly, yet she stopped when she encountered queue problems.

Consider a typical example:

> At a bank counter, ticket 12 is currently being served. I hold ticket 18. How many people are still waiting in line ahead of me?

My initial idea was straightforward: build an interactive animation that draws every person in line so she could count them one by one. Building on that idea, I cataloged common variations and turned 59 question types into an [interactive practice app](/en/education/math/queue/play/).

After finishing it, however, I noticed a more fundamental tension. Suppose I only draw ticket 12 and ticket 18 and ask her to fill in the people in between—how would she know how many to draw? If she already knew how many to draw, the problem would already be solved. Conversely, if I draw all five waiting people in advance and only ask her to count them, how can I tell whether she understands queue problems or is merely repeating basic counting?

## Counting Twice

Look closely at what happens if you ask a child to write down every number between 12 and 18. Does she need to calculate beforehand how many numbers she is going to write?

Clearly not. After 12 comes 13, so she writes 13; next comes 14, so she writes 14. Continuing up to 17, she notices that the very next number is the 18 already written on the right, and stops. Drawing a circle around each number as she writes it reproduces every person waiting in line. To find out how many circles there are, she simply goes back and counts them from the beginning.

This process actually involves **counting twice**: first reciting 13, 14, 15, 16, 17 to generate the objects under consideration, and then counting 1, 2, 3, 4, 5 to determine how many objects were generated.

{{fig:two-counts}}

When we normally teach young children to count, we place a few apples on a table and ask them to count from left to right: 1, 2, 3, 4, 5. Asked how many apples there are, they answer 5. If we then ask, "When you counted from 1 to 5 just now, how many numbers did you say?" the two questions look nearly identical on the surface. Switch the range to counting from 13 to 17, and the distinction becomes immediate.

Usually we use numbers to count apples; here, the objects being counted are themselves numbers. Counting on one's fingers makes this explicit: the mouth says 13, 14, 15, 16, 17 while the fingers start raising from 1.

Even adults hesitate on larger ranges. Counting from 37 to 53, how many numbers are spoken? Many people pause at 53 − 37, wondering whether to add 1. Replace 53 with 38 and the answer clears up immediately: 37 and 38 make two numbers. Although we only stepped forward by one, the starting 37 itself must be counted.

In addition, the original phrasing carries an inherent ambiguity: does ticket 12, who is already being served at the window, count as "ahead of me"? If so, the answer is 6. Under standard assumptions—one ticket per person, consecutive numbering, calling in strict order, and no one leaving—counting only the people ahead of me who are still waiting gives 5.

<div id="queue-demo">Ticket 12 is being served at the window, so five people holding tickets 13, 14, 15, 16, and 17 are waiting ahead of me (ticket 18). <a href="/en/education/math/queue/#queue-demo">Adjust the numbers and question interactively on the web page.</a></div>

## How Children Learn to Count

When people say a young child knows how to count, the natural follow-up question is "how high?" Yet even counting from 1 to 5 involves several distinct cognitive steps. Many young children can recite 1 through 5 fluently, much like reciting a short poem, yet still fail when asked to pick out exactly 5 apples from a larger pile.

Suppose a child can point to each apple one by one—1, 2, 3, 4, 5—and correctly answer "5" when asked how many there are. Does that mean she has fully grasped numerical quantity?

Developmental psychology research shows otherwise. In a 2008 [study by Sarnecka and Carey](https://uvadmt.github.io/docs/sarnecka2008.pdf), some 2- to 4-year-olds had not yet grasped that the final number spoken during counting represents the total cardinality of the set (the cardinality principle), even though they had already learned the procedural habit of repeating the last number whenever an adult asked "how many?"

The study also probes a deeper question: suppose we finish counting 5 apples and place 1 more apple into the group in full view, without allowing the child to recount. How does she know that the new total is precisely the next number after 5 in the memorized number list?

{{fig:apple-step}}

To an adult, "6 follows 5" seems self-evident. Yet examined closely, **"6 immediately follows 5" is a fact about a sequence of number words, whereas "adding one apple" is a physical operation on a set of objects.** Why should these two independent domains correspond so strictly? Moreover, the exact same correspondence holds if we replace apples with bananas, chairs, or claps. Sarnecka and Carey found that some children understand that adding items moves the count forward, yet have not yet mastered that adding exactly one item advances the number sequence by exactly one step.

Now return to the bank queue. If my daughter and I simply walked into a bank wearing jerseys numbered 12 and 18, those two numbers would tell us nothing about how many people stood between us. What makes the ticket dispenser different is that it performs an ordered count on our behalf: each arriving customer increments the counter by one and receives a printed index. Because the ticket numbers encode arrival order, customers do not even need to form a physical line in the lobby; from two paper slips alone, we can **reconstruct a queue that is not physically visible**.

If we followed the same procedure while counting a row of apples—sticking a numbered label onto each apple as we counted it, then handing someone two of those apples and asking how many lay between them—the problem would be structurally identical to the bank queue.

## Why Earlier Lessons Went Smoothly and This One Did Not

An instructive [experiment using a ruler to measure a crayon](https://www.mdpi.com/2079-3200/12/7/62) illustrates why hidden difficulties suddenly surface. Researchers showed second graders a drawing of a crayon above a ruler and asked for its length.

<figure class="qRaw" id="ruler-study">
<a href="/education/math/queue/ruler-kwon-2024-fig1.jpg"><img src="/education/math/queue/ruler-kwon-2024-fig1.jpg" width="789" height="204" alt="Original test items. The same length crayon spans 0 to 3 in A and 2 to 5 in B. The choices are 3, 4, 7 and 5." loading="lazy"></a>
<figcaption>Original test items. The ruler is marked in inches.<br><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11278360/#jintelligence-12-00062-f001">Kwon, Congdon, Ping &amp; Levine (2024), Fig. 1</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></figcaption>
</figure>

In A, the crayon extends from 0 to 3. Reading the number at the tip gives the right answer. In B, the same crayon has shifted two inches to the right, from 2 to 5. Reading the number at the tip now gives 5. Counting the marks at 2, 3, 4 and 5 gives 4. Each inch is the space between two successive marks. The crayon spans three such spaces.

{{fig:crayon}}

If an adult carefully aligns the left edge of every object with 0 whenever a child practices measurement, the child can answer every question correctly simply by reading the right-hand number. Under those conditions, neither the adult nor the child has an opportunity to discover whether length is understood as a count of intervals rather than an endpoint label.

Counting apples from 1 shares the same numerical coincidence: upon reaching the 5th apple, the cumulative count is also 5. "Which one in order" asks for an ordinal position, while "how many so far" asks for a cardinal quantity. These are fundamentally different questions, yet as long as counting starts at 1, their answers remain identical throughout the process. At the bank, however, ticket 13 is simultaneously the 1st person to count, breaking that coincidence.

This highlights a blind spot when adults judge the difficulty of a problem. We tend to evaluate difficulty by the arithmetic operation required—here, simple subtraction within 20. Yet recognizing that subtraction within 20 suffices requires understanding how the ticket dispenser numbers arrivals, reconstructing an unseen line from two numbers, and interpreting the slightly ambiguous wording "ahead of me" to decide exact start and end boundaries.

**By the time an adult concludes that a problem requires only subtraction within 20, the hardest modeling work of the problem is already done.**

From a single standard question alone, I cannot pinpoint which step caused my daughter to hesitate. Consider simplifying the numbers to "ticket 12 is being served, and I hold ticket 13; how many people are waiting ahead of me?" Here no calculation is needed at all. If parent and child do not even agree on what "waiting ahead of me" refers to, repeatedly explaining subtraction will not help.[^1]

<div id="table"></div>

A simple tabletop check helps separate these steps. Lay several pens in a row: the leftmost pen represents the person currently being served, and the rightmost represents me. Ask the child to pick up the pens representing everyone still waiting ahead of me. If she picks the right ones, both of you at least share the same reading of the question. Put the pens back and number them starting from 12. Then remove all the pens, leaving only the two end numbers, and ask her to rebuild the line herself—changing the right-hand number so she cannot rely on memorizing how many pens were on the table.

If she completes the first step effortlessly yet pauses on the second, it becomes clear exactly which part of the reasoning the initial animation had been doing on her behalf.

## Returning from 59 Question Types to Modeling

In the publisher's [Chapter 2 preview](https://academic.macmillan.com/academictrade/9780374621797/sixmathessentials/) of Terence Tao's recent book [Six Math Essentials](https://terrytao.wordpress.com/2026/11/10/six-math-essentials-now-available/), he uses a simple example to discuss algebra. Given that 6 trees yield 20 bushels of fruit, how much do 13 trees yield? Before algebraic notation became standard, learners memorized a specific procedural rule for this calculation. Change the question slightly—how many trees are needed to yield 30 bushels?—and a separate rule had to be learned.

For anyone comfortable with algebraic relationships, assuming equal yield per tree, writing `yield per tree × number of trees = total yield` collapses both questions into one. Which two quantities are known and which third quantity is unknown no longer creates a new category of problem.

Reading that passage made me reconsider my own 59-type practice app. Organizing queue problems into 59 distinct templates reverts to cataloging rules by surface variation. Expecting a first grader to memorize 59 separate procedures would impose an unnecessary burden. That brings back the original question: what is the actual purpose of building an interactive tool?

In light of this, I divided [Line Up](/en/education/math/queue/play/) into explicit tiers: **Grade 1 Core** focuses on separating ordinal rank from cardinal count, checking endpoint inclusion, and transitioning from objects to drawings, while **Extension** groups dynamic shifts, tree-and-interval puzzles, and multi-step reversals for later grades rather than expecting first graders to exhaust all 59 variations. Within the core practice, the most useful feature of the animation is **gradually removing visual support**: starting with concrete characters to tap, simplifying them into dots and lines, and eventually leaving a blank sheet for the child to draw independently.

One question still remains: if writing out 13 through 17 and counting them works, why learn to write an equation at all? Try changing ticket 18 to ticket 180.

{{fig:cumulative}}

The interactive figure above used "Subtract 10 from both" to demonstrate translation invariance: as long as the relative difference stays fixed, tickets 2 to 8 and tickets 12 to 18 have the exact same number of waiting people. When my ticket is 180 and drawing every circle becomes impractical, we shift to a cumulative-count perspective: assuming the ticket machine starts from ticket 1, issuing up to ticket 179 produces 179 tickets in total, and issuing up to ticket 12 earlier produced 12 tickets. The number of tickets from 13 through 179 is simply the difference between those two cumulative counts: 179 − 12. Returning to the original numbers, we often write 18 − 12 − 1; rewriting it as (18 − 1) − 12 makes the purpose of subtracting 1 transparent—`18 − 1` identifies the last waiting customer ahead of me, and subtracting the 12 tickets already called leaves those still waiting.

Later in that same chapter, Tao writes:

> But it’s better to try to fix a bad model than to not model a problem at all.

Over two years ago I wrote a post titled [A Wrong Map Is Better Than No Map](/en/2024/04/04/error-map-is-better-than-no-map/). Replacing "model" with "map" yields almost the exact same sentence. Back then I was thinking from a student's perspective about acquiring an initial framework early on. Teaching first-grade math to my daughter raised a harder question: once I put a diagram in front of her, how do I know whether she can build and revise a model herself?

The companion app includes a role-swap activity, [You Ask, I Guess](/en/education/math/queue/play/#together): when she highlights tickets 13 through 17, I try to reconstruct the question she had in mind. At the same time, I can offer a variation that tests the assumptions behind our model:

Suppose one customer pressed the button twice by mistake and took both tickets 15 and 16, while everyone else took a single ticket. How many people are waiting ahead of me now?

{{fig:ticket-owners}}

The ticket machine made no error, and 17 − 12 still equals 5. The mismatch arises because we assumed one ticket represents one person, whereas the machine counts slips of paper dispensed—5 tickets now correspond to 4 people. If my daughter circles 15 and 16 together and explains that they belong to the same person, she has recognized the boundary between a mathematical model and the real situation, and there is no need to add a 60th question type.

[^1]: Fuchs et al. conducted a [randomized controlled trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC7989819/) with 391 first-grade students at risk for mathematics difficulty. Students receiving number-knowledge and calculation practice outperformed controls on arithmetic, but showed no significant advantage on word problems. Both groups receiving schema-based instruction on word-problem quantity structures showed clear gains on word problems, with the group that also received explicit language-comprehension instruction performing strongest.

# Why Don’t Kids Think to Add or Subtract When They Already Know How?

After finishing [my previous post on queue problems](/en/education/math/queue/), I realized there was one step I had not fully thought through myself.

In that example, the bank is serving ticket 12 and I hold ticket 18. Toward the end of the post, I asked a question: if my daughter can write out the numbers 13 through 17 and count them from the beginning to see how many people are waiting ahead of me, why learn to write an equation at all?

My answer then was to change ticket 18 to ticket 180.

In hindsight, changing 18 to 180 would mainly leave my daughter wondering why her father wanted her to draw more than a hundred circles. Even after deciding that drawing so many circles is tedious, how would she arrive at subtraction from that?

I skipped over that step and went on at length to explain why 179 − 12 works.

Lately, while working on math with my first-grade daughter, one question has stayed with me. If I write down two numbers with a plus or minus sign between them, she calculates the answer without difficulty. Give her a real situation—even with very small numbers—and she may not connect it to the addition and subtraction she already knows.

At first I assumed she understood addition fairly well and subtraction less well, especially what subtraction is used for. Then I began to question what evidence I had that she genuinely understood addition in the first place.

## “Put Down 5 More” and “Keep Going Until You Have 8”

Suppose there are 3 blocks on the table and a full basket of blocks nearby. I ask my daughter to take 5 more from the basket, place them on the table, and tell me how many there are altogether.

If she places 5 blocks on the table, counts all of them from the beginning, and answers 8, she has solved the problem. What if, after counting the initial 3 blocks, I cover them with an overturned box and then ask her to add 5 more?

Now that earlier count of 3 matters. The first 3 blocks are out of sight, so she says “4” for the first new block, “5” for the second, and continues counting from 3.

If I had only asked how many blocks were on the table, she would count them, answer 3, and finish. Here the situation changes: the result of the previous count is retained as the starting point for the next count.

Yet with a full basket of blocks sitting beside her, **at what number should she stop?**

I know the total is 8, of course. The entire purpose of the question, however, is for her to find that total; I cannot expect her to know in advance that she should stop at 8.

Try it directly. Each time you place a block, count aloud from 3 while raising your fingers starting from 1, recording both counts side by side.

{{fig:stop}}

The top row tracks the total number of blocks on the table; the bottom row counts only the newly added blocks. Stop when the bottom row reaches 5, and read the number on the top row.

Now rephrase the problem.

> There are 3 blocks on the table. Keep adding blocks until there are 8. How many blocks did you add?

If I recorded both tasks on video and muted the sound, it would be nearly impossible to tell which one was the addition problem and which was the subtraction problem. Even the numbers she says aloud—4, 5, 6, 7, 8—can be identical in both cases.

The only difference lies in what signals the stop: in the first problem, the 5 on the bottom row tells her when to stop, and she reads the 8 on top; in the second, the 8 on top tells her when to stop, and she reads the 5 on the bottom.

When teaching operations, we often say that putting things in means addition and taking things away means subtraction. Here she puts blocks onto the table both times. Why does the second problem turn into subtraction?

Written in the order of her actual actions, `3 + □ = 8` is far more natural.

Once all 8 blocks are on the table, tap the box in the figure to reveal all of them, then cover those 3 blocks again. How many remain in view?

Now it becomes a familiar subtraction problem. The key point is that **the 3 blocks covered up out of the 8 are precisely the 3 that were already on the table at the start—the ones she did not have to fetch.** The visible blocks are naturally the ones she took from the basket.

Seen this way, if she counts on from 3 to 8 and raises 5 fingers, reminding her afterward that “this is a subtraction problem” adds very little useful information. Going in the opposite direction may help more: pointing to those 5 fingers and showing her that the `8 − 3` she already computes mentally yields the exact number of blocks she just added.

## How Many More Birds Than Worms?

While reading on this topic, I came across [an experiment](https://files.eric.ed.gov/fulltext/ED252410.pdf#page=22) conducted by Hudson.

Children are shown a drawing with several birds and several worms and asked: “How many more birds than worms are there?”

Then the question is rephrased: “Suppose the birds all race over to get the worms, and each bird can get at most one worm. Once all the worms are taken, how many birds do not get a worm?”

Hudson gave children 8 problems of each type, setting at least 6 correct as the mastery threshold. Among 28 first graders, 64% reached that threshold with the first wording, whereas all 28 did with the second. Among 24 younger children in kindergarten, the rates were 25% and 96% respectively.[^1]

Using the same numbers as before—8 and 3—choose any 3 birds and give each one a worm.

{{fig:birds}}

If a child asks which specific birds are the “extra” ones, the question is difficult to answer. Claiming it is the last 5 birds in line has no clear justification.

Framing the scene as dividing up worms changes this: once the 3 worms are distributed, it is immediately clear which birds did not get one.

Distribute the worms again. A bird that missed out the first time may get one this time, yet the number of birds left without a worm never changes.

**To know which birds go without a worm, we have to wait until the worms are distributed. To know how many go without one, we can calculate the answer before distribution even starts.**

That directly answers my earlier question about what subtraction is for.

Of course, a child can draw a line connecting each worm to a bird and count the unpaired birds. Even if she answers all 8 questions correctly, that alone does not establish that she performed 8 subtractions.

## What Is the 3 Being Subtracted from 8?

Looking closer reveals another subtle point.

Eight birds and 3 worms: `8 − 3 = 5`. If my daughter added 8 birds and 3 worms and told me there were 11 birds, I would ask why she was counting worms as birds.

Yet now I am subtracting 3 worms from 8 birds. Why is subtraction valid here?

Restoring the omitted intermediate step makes the logic clear. There are 3 worms, distributed one per bird until none remain, so exactly 3 birds receive a worm. What we subtract from the 8 birds is those 3 birds.

When teaching subtraction, the most common example is: “There are 8 apples; 3 are eaten; how many are left?” Place that alongside the previous two examples and tap the 3 in the equation to see what is subtracted in each case.

{{fig:relations}}

With the apples, the 3 eaten apples were part of the original 8 from the beginning, which is immediately obvious.

With the blocks, only 3 are currently on the table, while 8 is the target total after she finishes adding. She has to treat the 3 blocks in front of her as part of a future total of 8.

With the birds and worms, all 8 birds and all 3 worms are visible at once. We have to infer the size of a subset of birds from the count of worms.

Writing this out clarified how I originally concluded that my daughter already knew addition and subtraction.

I wrote `8 − 3 = □` on paper and asked her to fill in the blank. On the surface, I gave her two known numbers; in reality, I had already filled in the minus sign for her.

**I wanted to see when my daughter would recognize a situation as subtraction, yet when I tested her with arithmetic exercises, I had already written the minus sign in advance.**

Once written as `8 − 3`, every distinction among the three situations disappears. That is the value of mathematical abstraction: after mastering `8 − 3` once, you can reuse the exact same relationship in a setting that looks unrelated to eating apples—provided you can recognize that the underlying numerical structure is the same.

## The 11 People Who Already Left

Return to the bank queue. Suppose tickets are issued and called sequentially from 1, one per person. The first 11 customers have finished and left, number 12 is at the counter, and I hold number 18.

{{fig:bank}}

If I draw the queue, I start at number 12 at the earliest. Customers 1 through 11 have already left; there is no reason to draw them.

Yet the `179 − 12` I explained in my previous post becomes `17 − 12` with smaller numbers. Does that 17 include the 11 people who have already left?

It does—and so does the 12 being subtracted.

In other words, to apply subtraction using the method I taught my daughter, we first have to bring those 11 departed customers back into the line.

In the previous essay, I spent considerable space verifying why that calculation is valid. Looking back, even if my explanation were completely rigorous, my daughter could reasonably ask: “They have already left—why would you think to count them?”

## Joshua Trees

Ten years ago, in [a post on metaphor](/en/2016/02/26/metaphor/), I quoted the opening story from Robin Williams’s *The Non-Designer’s Design Book*: after living in the same neighborhood for over a decade, she learned to recognize a Joshua tree from a book, went outside for a walk, and realized the neighborhood was full of them.

I wrote at the time that we build a concept out of experience, and once we possess that concept, we notice matching instances around us far more readily.

With a Joshua tree, however, you can at least take a photograph and compare it against trees outside. If I needed a single illustration for subtraction, what picture would belong beside it?

Choose a picture of eating apples, and outside we encounter birds dividing up worms.

I later built another practice app, [Piece by Piece](/en/education/math/bonds/play/), placed ahead of *Line Up* as Math 00. While creating *Line Up*, I spent much effort collecting different ways of phrasing the same class of problem. This time I did the opposite: I gathered problems that look unrelated on the surface to see whether my daughter would group them together.

For instance: there are 3 birds in a tree, and 5 more fly in; how many birds are in the tree now? Which of the following problems is closer to it?

* There are 2 carrots in one basket and 4 in another; how many carrots are there in all?
* There are 9 shells, and 1 is given away; how many shells are left?

Sorting by the answer puts birds and shells together, since both equal 8. By the structure I had in mind, birds and carrots belong together because both combine two parts to find a whole. If she chooses the shells, I should ask first what criterion she used to group them.

Using this app to test whether my daughter turns to addition and subtraction spontaneously has a built-in limitation, however. Its subtitle is “From Counting to Addition and Subtraction”—before she opens a single level, the goal is already announced.

Suppose 8 people are having dinner at home, 3 pairs of chopsticks are already on the table, and the chopstick holder sits right beside us. If I set the table myself, I would likely place one pair at each empty seat and finish without noticing how many pairs I had taken. What basis is there for expecting a first grader to write a subtraction equation first?

Next time I can change one condition: the same 8 people, the same 3 pairs on the table, except the chopstick holder stays in the kitchen.

From the kitchen, I can ask my daughter in the dining room: “I’m coming over now and can bring the chopsticks along—how many more pairs do we need?”

[^1]: Data from Riley, Greeno, and Heller’s summary of Hudson’s study in [Table 4.7 of *Development of Children’s Problem-Solving Ability in Arithmetic*](https://files.eric.ed.gov/fulltext/ED252410.pdf#page=22), reporting the proportion of children meeting the criterion above. The interactive figure here preserves the framing while adapting the numbers and visual presentation.

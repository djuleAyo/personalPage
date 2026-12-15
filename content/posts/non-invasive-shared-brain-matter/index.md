+++
draft = false
date = 2026-12-15T20:00:00+01:00
title = "Non-invasive shared brain matter"
slug = "non-invasive-shared-brain-matter"
description = "I want a computer to help me remember what I’m looking for, even when I can give it only the first association. A small experiment with 156 emoji."
summary = "I went looking for a drop of sweat and came away with an upside-down smile. Somewhere in between, a computer lent me a word."
tags = ["search", "interaction design", "Chant"]
interactive = true
+++

It pains me to admit that after a long enough scrolling session, my thumb itches to swipe when somebody in front of me is talking too slowly.

I wish I were speaking figuratively about the thumb.

For years I’ve been hearing about the read/write interface we’re going to have once we put a chip in the brain. Meanwhile, somebody has had considerable success programming my thumb.

After hours of orchestrating coding agents I sometimes feel a strange tingling in my head. That one thrills me, although I have no idea what it means. Then I go to bed. In the morning I’m faced with a much less mysterious problem. How do I pick up half a dozen unfinished thoughts, including the ones I’ve forgotten I had?

**I’d like to give a computer the one association I can recall and have it help me remember what I’m looking for.**

## Lend me a word

Say I’ve just told the team I fixed the build. Somebody sends me a screenshot of the build failing.

I want to reply with that smiling face with a drop of blue.

You probably know which one I mean. Bear with me.

Of the 156 emoji in my little graph, 28 are tagged *blue*. Two of those are smiling faces. The words underneath them are the clues that can still separate the two.

Pick **awkwardness**. Then remove **blue**.

{{< recall-demo >}}

We started with 😂 and 😅. Of the two, only 😅 was marked *awkward*. Lose the requirement for blue and in comes 🙃.

And damn it, 🙃 is a much better reply to that screenshot.

I knew about the drop of sweat. It wouldn’t have occurred to me to type *awkwardness*, even though it’s right there in my own data. I borrowed the word from one face to find another.

**The clue that got me there was also the clue I had to get rid of.**

This is the part of search that I keep missing when I’m given a box to type in and a ranked list of answers. An embedding model might find the perfect face on the first try. I’d still like to see what else is true of the things it found. One of those facts might give me a better question.

## Yes, those are filters

In 1945, Vannevar Bush imagined people leaving [trails of associations](https://www.w3.org/History/1945/vbush/vbush-all.shtml) through their records. In 1989, Marcia Bates described how [the query itself changes](https://pages.gseis.ucla.edu/faculty/bates/berrypicking.html) as people learn from a search. Berkeley’s [Flamenco project](https://flamenco.berkeley.edu/papers/flamenco-chi03.pdf) let people explore images by combining categories and seeing where they could go next.

Here’s where it gets interesting for me as a programmer.

Suppose I’m trying to remember a photograph. I remember the kitchen in my grandmother’s house. Looking through pictures of the kitchen, I notice my brother wearing a plaster cast. Of course. That was the summer he broke his arm.

So I select the summer and let go of the kitchen.

There’s the photograph. It was taken outside.

Had I described the photograph to a very clever machine at the start, the one detail I could give it would have been wrong. It was a perfectly good description of a different photograph.

Now suppose I say, “Make a contact sheet of these and send it to my brother.”

**How do I say “these” to a program?**

## What we share

By the time I say “these”, the screen is already drawing a set of photographs. The contact sheet program can take those very same object IDs as its input. A language model might interpret the rest of my sentence. I’d hate to have it guess what *these* means from a transcript of my search. The transcript is full of kitchens.

I’ve been building a graph language called Chant. Here are three lines from [the collection behind the example](https://www.djuleayo.com/posts/non-invasive-shared-brain-matter/emojis.chant.txt).

```text
@"😂".(face yellow blue joy)
@"😅".(face yellow blue relief awkwardness)
@"🙃".(face yellow awkwardness)
```

The dot attaches properties. Elsewhere in the same graph, all three are classified as smiling faces. The colours and feelings are annotations. Nobody is counting blue pixels. You’re welcome to disagree with me about the emotional life of 🙃.

I want to be able to reach one photograph through a family tree, a map or a calendar. In my project I call these overlapping ways of organising the same objects [lattice groups](https://www.djuleayo.com/projects/tmr/). That works for me because **the photograph has an identity independent of the route I took to it**. Move a photograph to a different album and a link to the photograph still works. Ask for the contents of the old album and you’ll get a different answer.

That separation matters for language, too. My brother and I can both call the same man *Dad*. My brother’s children can call him *Grandpa*. If one of them says *Dad*, we’ve moved one generation down the tree. I want the software to let us keep our own words and still refer to the right person.

## How to keep a question

The search itself is simple enough to do with pencil and paper. Each clue picks out a set of objects. Keep the intersection. For every possible next clue, count how many of the remaining objects it would keep. Offer the ones that make a distinction.

Here’s a detail I love. *Relief* and *awkwardness* both picked out 😅. A clever optimisation might have spared you one of those apparently redundant choices. But remove *blue* and run the remaining clues over the whole collection again. *Relief* keeps you at 😅. *Awkwardness* gives you 🙃 as well.

For a fixed graph and a fixed choice of relations, a program can repeat those steps exactly. My part was recognising that the summer mattered more than the kitchen.

I can keep the list of photographs or I can keep the question that found them. If my sister adds another photograph from that summer tomorrow, I expect the two to disagree.

**I’d like to send the list and keep the question.**

Here I’ve saved the pair 😅 🙃 and the question *which smiling faces are awkward?* If you share my reservations about the sincerity of 🙂, try changing its description.

{{< recall-demo "edit" >}}

Did you see the two searches move in opposite directions?

The first is easy. Give one more face the property *awkwardness* and the answer grows from two to three.

The other runs backwards. I give the computer two examples, 🙂 and 🙃. It collects **every clue they share** and shows me everything that fits. Initially all ten smiling faces qualify. Give the pair one more thing in common and suddenly only three qualify. I taught it one fact about one face and seven others disappeared.

There’s a precise sense in which we’ve built a lattice here. Take all the sets you can describe by combining these clues with *and*. Include the whole collection when you give no clues and the empty set when the clues contradict each other. Order those sets by inclusion.

Two sets have a largest common subset, their intersection. To find the smallest describable set containing both, take the clues shared by every object in either set and search with those. That’s [formal concept analysis](https://iccl.inf.tu-dresden.de/w/images/4/49/IntroFCA-RW2019.pdf#page=2). It works for this particular view of the graph.

The examples share a snapshot from Compass, my graph browser. The page does the filtering locally in JavaScript. Your edit changes what you can find in the first example, too. It disappears when you reload the page.

Here’s the same experiment in Chant, starting with the original collection.

```text
question/`[SmilingFaceEmoji/$ $.awkwardness]
answer/$question

@"🙂".awkwardness

$answer
$question
```

The backtick saves the question. The two dollar signs inside the brackets stand for the same object. It has to be a smiling face and have the property *awkwardness*. On the second line I ask the question once and keep the objects it finds.

Then I add a fact. `$answer` still gives me the original pair. `$question` asks again and gets all three.

The part that delights me is that the question itself is now an object. I can associate it with *failed builds*. A year from now I might find the question again by looking through things that have gone wrong with my software.

The photo archive that understands “send these” is still a thought experiment. But now I know what I want to pass from one program to the next.

That’s what I mean by *shared brain matter*. I can teach the computer an association on the day I make it. Six months later, when all I have left is a vague recollection of a kitchen, it can return the favour. And at any point along the way a program can pick up exactly what I’m looking at.

## Who lent me the word?

I cheated a little at the beginning. I gave you two clues. Suppose I’d given you just *blue*.

There are 28 matches and 64 ways to narrow them down. I have room for five buttons. In the first example I gave the space to the clues that would keep the most objects. Look what that does to somebody trying to remember a facial expression.

{{< recall-demo "rule" >}}

Four of my five buttons went to flags and geography. Give feelings priority and suddenly *awkwardness* is within reach. All 28 objects stayed put.

I wrote both rules. I can open my editor and change either of them. You got a checkbox.

I’d like you to be able to find the rule that chose those five words in much the same way you found 🙃. Start from a suggestion, follow it back to the rule, see what else uses it, make your own copy and try it out. If you like the result, keep it.

Now suppose the program that runs your rule, the interpreter, is something you can also find and change. What runs *that*?

In his [1982 MIT dissertation](https://publications.csail.mit.edu/lcs/pubs/pdf/MIT-LCS-TR-272.pdf#page=677), Brian Cantwell Smith explored a language in which a program could inspect its interpreter. That interpreter was itself a program running under another interpreter, and so on. This is the *reflective tower*.

[Jim des Rivières and Smith](https://doi.org/10.1145/800055.802050) gave a lovely argument in 1984. Suppose a computation runs user code at only finitely many levels. Above them, each interpreter is just running another copy of the standard interpreter. A single processor can stand in for that whole repeating part. Each extra interpreter you run explicitly buys you one more level at which the program can do something interesting.

What I take from that work is a design question for Chant. **How little of the system do I have to freeze in order to let you change the rest?**

Today I can store the question in Chant. The rule that chose your five words still lives in the JavaScript of this page. I’d like to close that gap.

## What gets written back

Some [astronauts returning to Earth](https://ntrs.nasa.gov/citations/20040201527) have felt they were turning while trying to walk in a straight line. You can also stay right here on Earth, add a single signal to a familiar environment and see how people learn to use it.

In one experiment, the [feelSpace belt](https://pmc.ncbi.nlm.nih.gov/articles/PMC4154453/) vibrated on the side of the wearer’s waist facing magnetic north. Turn around and the vibration moves. Over seven weeks, wearers described the signal feeling more and more like a direction in space.

I keep thinking about how little information the belt had to convey, and how faithfully it had to be there.

I’ve already had [my coding environment running in glasses](https://www.djuleayo.com/projects/tmr/). What interests me about wearing the display is how short the interval could be between recognising something and teaching the system what it means to me. I glance at a photograph. A name comes back to me. I say it. The next time I see that person in another context, the connection is there. After a year of this, what will I expect to remember when I take the glasses off?

A belt has the considerable advantage that we can check which way north is.

In the little experiment I gave flags four of the five best seats in the house by sorting some integers. Now put that display between me and the people I love, every day.

Who gets to decide what should come to mind when I look at my brother?

His face could bring back an argument or the summer he broke his arm. A few seconds of video, with the sound on, could do a great deal to settle which one comes first. [Emotional arousal can strengthen memory for one detail at the expense of another](https://pubmed.ncbi.nlm.nih.gov/24311478/).

I could own every photograph, every recording, every byte of it. Somebody else could own the associations, decide which ones to show me, and spend years rehearsing them with me.

That’s why I want to be able to inspect those associations, correct them and take them with me. I’d also like a very easy way to turn the whole thing off.

The person talking too slowly had nothing to do with the design of my phone. Yet here I am, trying to swipe them.

Non-invasive.

God help us.

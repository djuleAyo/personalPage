+++
draft = false
date = 2026-12-15T19:59:00+01:00
title = "How to keep a question"
slug = "how-to-keep-a-question"
description = "Try a search where the clue that gets you to the answer is the one you have to throw away. Three experiments with 156 emoji."
summary = "I went looking for a drop of sweat and came away with an upside-down smile. Somewhere in between, a computer lent me a word."
tags = ["search", "interaction design", "Chant"]
interactive = true
images = ["/share/question.png"]
nextSteps = [
  { label = "Explore the graph in Compass", url = "/projects/tmr/#compass-semantic-graph-navigation", event = "Open Compass" },
  { label = "See how one object fits several hierarchies", url = "/projects/tmr/#lattice-groups-one-object-many-organizations", event = "Open TMR" }
]
+++

I’ve just told the team I fixed the build. Somebody sends me a screenshot of the build failing.

I want to reply with that smiling face with a drop of blue.

You probably know which one I mean. Bear with me.

Of the 156 emoji in this collection, 28 are tagged *blue*. Two of those are smiling faces. The words underneath them are the clues that can still separate the two.

Pick **awkwardness**. Then remove **blue**.

{{< recall-demo >}}

We started with 😂 and 😅. Of the two, only 😅 was marked *awkward*. Lose the requirement for blue and in comes 🙃.

And damn it, 🙃 is a much better reply to that screenshot.

I knew about the drop of sweat. It wouldn’t have occurred to me to type *awkwardness*, even though it’s right there in my own data. I borrowed the word from one face to find another.

**The clue that got me there was also the clue I had to get rid of.**

## A perfectly reasonable optimisation

Try it again. Reset the clues, pick *relief* instead of *awkwardness*, then remove *blue*.

Same first step. Different destination.

Both words initially select exactly one face, 😅. A programmer looking at the two identical results and a shortage of space on a phone might reasonably show just one of those buttons.

Suppose I kept *relief*. You’d have found the face with the sweat and I’d have destroyed the route to the better joke.

Here’s the entire difference in the data.

```text
@"😂".(face yellow blue joy)
@"😅".(face yellow blue relief awkwardness)
@"🙃".(face yellow awkwardness)
```

The dot attaches properties. Elsewhere in the [collection](/posts/how-to-keep-a-question/emojis.chant.txt), all three are classified as smiling faces. The colours and feelings are annotations. Nobody is counting blue pixels. You’re welcome to disagree with me about the emotional life of 🙃.

Each clue picks out a set of objects. Keep the intersection of the sets you’ve selected. For every possible next clue, count how many of the remaining objects it would keep. Offer the ones that make a distinction.

The little trap is what happens when you *remove* a clue. You have to be able to ask the remaining question of the whole collection again. If all I kept was the face you’d narrowed it down to, where would I get the upside-down one from?

## How do I say “these” to a program?

In 1945, Vannevar Bush imagined people leaving [trails of associations](https://www.w3.org/History/1945/vbush/vbush-all.shtml) through their records. In 1989, Marcia Bates described how [the query itself changes](https://pages.gseis.ucla.edu/faculty/bates/berrypicking.html) as people learn from a search. Berkeley’s [Flamenco project](https://flamenco.berkeley.edu/papers/flamenco-chi03.pdf) let people explore images through several intersecting hierarchies.

An embedding model might have found the perfect face on the first try. I’d still like to see what else is true of the things it found. One of those facts might give me a better question.

And I want to be able to hand the answer to another program.

Imagine looking for an old photograph. You remember your grandmother’s kitchen. Among the pictures of the kitchen you spot your brother wearing a plaster cast. Of course. That was the summer he broke his arm. Keep the summer, drop the kitchen, and there’s the picture. It was taken outside.

“Make a contact sheet of these and send it to my brother.”

By the time I say “these”, the screen is already drawing a set of photographs. The contact sheet program can take those very same object IDs as its input. A language model might interpret the rest of my sentence. I’d hate to have it guess what *these* means from a transcript of my search. The transcript is full of kitchens.

For that to work, a photograph needs an identity independent of how I reached it. I can organise the same photographs through a family tree, a map and a calendar. Move one to another album and the reference I’ve handed the program should still work. Ask for the contents of the old album and the answer should change.

There’s a similar distinction in time. If my sister adds a photo from that summer tomorrow, I’d like it to turn up in my search. I’d be rather alarmed if it turned up in the contact sheet I sent yesterday.

**I’d like to send the list and keep the question.**

## One edit, two searches

Here I’ve saved the pair 😅 🙃 and the question *which smiling faces are awkward?*

I’ve also asked a second question in the opposite direction. Given two examples, 🙂 and 🙃, what else fits everything they have in common?

If you share my reservations about the sincerity of 🙂, try changing its description.

{{< recall-demo "edit" >}}

The saved pair stays put.

The first search grows from two to three. I’ve given one more smiling face the property *awkwardness*.

The second search shrinks from ten to three. It takes every clue 🙂 and 🙃 share and finds everything that fits. Initially all ten smiling faces qualify. Now the pair share one extra clue. Seven faces have just lost their place in the answer.

There’s a precise sense in which we’ve built a lattice here. Take all the sets you can describe by combining these clues with *and*. Include the whole collection when you give no clues and the empty set when the clues contradict each other. Order those sets by inclusion.

Two such sets have a largest common subset, their intersection. To find the smallest describable set containing both, take the clues shared by every object across the two sets and search with those. The result can include objects you never gave it. We started with 🙂 and 🙃 and got 😅 for free.

That’s [formal concept analysis](https://iccl.inf.tu-dresden.de/w/images/4/49/IntroFCA-RW2019.pdf#page=2). The lattice belongs to this view of the collection. Change the vocabulary of clues and you can change which groups exist at all.

## A question you can find again

Here’s the first search in Chant, the graph language I used for the collection.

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

You can try the effects of the edit in the first example, too. The widgets on this page share a snapshot of the collection from Compass. They do the filtering locally in JavaScript. Reloading the page restores the original data.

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

What I take from that work is a design question. **How little of the system do I have to freeze in order to let you change the rest?**

Today I can store the question in the graph. The rule that chose your five words still lives in the JavaScript of this page.

Of all the things to leave out of a system for exploring associations, I seem to have left out the thing that decides which associations you see.

---

*I wrote about [what happens when you live with such a system for years](/posts/non-invasive-shared-brain-matter/).*

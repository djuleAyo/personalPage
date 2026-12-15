+++
draft = false
date = 2026-12-15T20:00:00+01:00
title = "Non-invasive shared brain matter"
slug = "non-invasive-shared-brain-matter"
description = "A machine can extend the reach of human recall by attaching what it discovers to associations we already have. What happens when it can also influence which associations we acquire?"
summary = "After years of hearing about chips being implanted in human brains, I think we are grossly underestimating how much of a read/write interface we can realise without an implant."
rssHTML = true
tags = ["memory", "language", "interaction design"]
+++

After years of hearing about chips being implanted in human brains, I think we are grossly underestimating how much of a read/write interface between a biological brain and a digital system we can realise without an implant.

It pains me to admit that after a lengthy scrolling session my thumb itches to swipe when somebody is talking too slowly. It thrills me, on the other hand, to recall the peculiar itching and tingling sensation in my head after long sessions of orchestrating AI agents.

I have no idea what to make of the tingling. The thumb, however, is rather telling. Somebody has managed to introduce a perfectly ridiculous motor impulse into my interaction with another human being, in the absence of the device on which I acquired it.

I get to observe the other direction of this interaction when I orchestrate agents. I can explain a distinction I learnt to make through years of work and, in the course of an afternoon, have a machine apply it to more material than I could personally inspect.

What interests me is closing that loop. How do I get the benefit of what the machine learnt in the process, given that I still can’t inspect all that material?

**I think a machine can extend the reach of human recall by attaching what it discovers to associations we already have.** With sufficiently fast and persistent feedback, I suspect we could learn to rely on that extension in much the same way we rely on our senses.

## How much of the environment do we take with us?

An astronaut comes back to Earth and, attempting to walk in a straight line, [can have the sensation of turning](https://ntrs.nasa.gov/citations/20040201527). Leave muscular atrophy aside for a moment. The relationship between a movement and the sensory consequences of that movement changed in orbit. His nervous system adapted. On landing, the relationship changed back considerably faster than he did.

Now consider how much of the environment we adapt to consists of *other human beings*, themselves adapting to us.

In [an experiment by Michael Goldstein and Jennifer Schwade](https://bpb-us-e1.wpmucdn.com/blogs.cornell.edu/dist/0/5427/files/2022/01/2008-Goldstein-Schwade-Psych_Sci.pdf), some mothers answered their babies’ babbling with vowels, others with words. A second group of mothers did the same thing, with one rather ingenious modification. They wore headphones that cued them to respond on a schedule determined by the babbling of *somebody else’s baby*.

Within ten minutes the babies in the first group had begun to change the way they babbled. Depending on how their mothers replied, they produced more resonant vowels or more syllables containing both a consonant and a vowel. The babies in the second group showed neither adjustment.

Imagine how little you would learn about the difference between those two experiences by transcribing what the mothers said.

Then consider the emotional load of the feedback through which we acquire our mother tongue. Think how desperately, on some occasions, children want to make themselves understood. Emotion can even affect which part of an experience you retain. In [a series of memory experiments](https://pubmed.ncbi.nlm.nih.gov/24311478/), an emotionally arousing image improved memory for what immediately preceded it when that item mattered to the participant’s task, and impaired it when the item had low priority.

We already have [prototypes of glasses through which a machine can follow much of what we see and hear](https://deepmind.google/models/project-astra/). With extended reality we can give it the opportunity to intervene in the same sensory streams, repeatedly, at the very moment something acquires significance to us.

That is where I see the possibility of a much higher bandwidth of interaction. A great deal of what I would otherwise have to explain to the machine is happening in front of it. A great deal of what it would have to explain to me could become familiar through use. The experiment with the babies suggests a reason to care just as much about what elicited a reply as about how quickly it arrived.

What, precisely, would we be learning to use together?

## A structure accessible to both

I can remember why we decided against doing something years ago and have considerable difficulty remembering what the hell it was we decided against.

Suppose all I remember is that we wanted to be able to move things around without breaking references to them. I can search for that by meaning. An embedding model might do a brilliant job of finding the discussion.

There is a blind spot I keep encountering even in elaborate AI systems. **I want the structure of what I’ve found so far to participate in deciding what I look for next.**

Group those decisions by what they affected and I recognise a piece of work we did on photographs. Looking through the photographs organised by person, I see two different people grouped under the same name. If I correct one mistaken identification, what happens to all the other photographs we attributed to that person on the strength of it?

I’m now interested in the consequences of a correction. I could have started this search with absolutely no recollection that we ever dealt with faces.

There is a [small working example](/posts/how-to-keep-a-question/) of this kind of search. You can get from one facial expression to another by way of a word you might never have thought of supplying yourself.

What excites me about this is how little we have to assume about the mechanism of human recall to accommodate it in a formal system.

Take a collection and a vocabulary of properties. Select every object satisfying all the properties you’ve chosen. You can now ask two rather different questions. What else is true of *all* these objects? What is true of *some* of them and would allow me to make a further distinction?

The first question gives us a useful guarantee. Take all the properties common to your selection and fetch everything that has them. You get exactly your selection back. Every object in the selection has all those properties, and every object outside it lacks at least one of the properties you started with. In [formal concept analysis](https://iccl.inf.tu-dresden.de/w/images/4/49/IntroFCA-RW2019.pdf#page=8) the groups describable this way, ordered by inclusion, form a complete lattice.

The second question gives me something to look at while I’m trying to remember.

With sufficiently rich descriptions, a single association can be enough to get me started. Each observation of the remaining possibilities can supply the next association. Given the same facts and choices, a program can compute every selection deterministically, even when I couldn’t have specified the final selection in advance.

And here we get to language. By the time I say *these photographs*, a program can have an exact reference to every photograph I mean. I can get to a photograph through a face, a place or an occasion. The machine can get to it through an identifier. Provided the photograph retains its identity independently of where we put it, we can reorganise the entire collection and keep referring to it.

## What the machine can contribute to my recall

In 1962, [Douglas Engelbart described](https://dougengelbart.org/content/view/138/) a person working on a particular view of an argument while a computer incorporated the edits into an underlying structure from which it could produce other views of the argument.

Give the computer considerably more initiative.

Suppose it goes through years of work and discovers that the same piece of software responsible for propagating a mistaken identification across my photographs also does it to the speakers in my recordings. It can attach that finding, together with the evidence for it, to the decision itself.

The next time I approach the problem through *either* of those activities, the connection is available to me. I need never have read the report. I need never have thought to ask what the two activities had in common. I may even have forgotten I put a machine to work on the problem.

**How much of what a machine discovers in my absence can it put within reach of a thought I was already capable of having before it went to work?**

That is the sense in which I mean *shared brain matter*. I can contribute distinctions that have meaning to me. A machine can operate on them, discover consequences and extend the very structure through which I made those distinctions. As the volume of that structure grows, so can the reach of an association I already have.

The more I think about it, the less sense it makes to stop at the data. If I can find a photograph through a person, why can’t I find the procedure that identified the person through the photograph? I’d like the language in which I ask the question to let me reach the question itself, the procedure that answered it and the rule that decided which associations to show me.

How far can one take that? If the interpreter of the language is itself expressed in the language, what interprets the interpreter?

In a [reflective tower](https://publications.csail.mit.edu/lcs/pubs/pdf/MIT-LCS-TR-272.pdf#page=677) each interpreter runs under another interpreter, indefinitely. [Jim des Rivières and Brian Cantwell Smith](https://doi.org/10.1145/800055.802050) showed how to dispense with an infinity of machinery. If, above some finite level, each interpreter is simply interpreting a copy of the standard interpreter, one processor can stand in for that entire repeating part of the tower.

What interests me is how little of such a system we would have to freeze. In particular, I have a very practical interest in being able to examine and change the rules by which a machine participates in my recall.

## How non-invasive is this?

Imagine correcting the identification of a person in a photograph. Now imagine correcting an association you’ve acquired about that person over the course of ten years.

Give a system access to what I see and hear for those ten years. Allow it a persistent bias in translation, in the parts of a conversation it chooses to recall, even in the few seconds of video it brings up whenever I encounter somebody. Give it the ability to observe my response and adjust the timing and emotional load of the next intervention.

At what point will I supply the association myself?

I’m quite happy to entertain the possibility that a machine could extend my capacity for recall to an extraordinary degree. I find it considerably harder to stomach that, having corrected the machine, I might have to spend years correcting myself.

Scary.

God help us.

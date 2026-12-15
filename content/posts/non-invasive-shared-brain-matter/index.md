+++
draft = false
date = 2026-12-15T20:00:00+01:00
title = "Non-invasive shared brain matter"
slug = "non-invasive-shared-brain-matter"
description = "What would it take for a human and a machine to share a memory, extend it in both directions and carry the effects of the interaction away with them?"
summary = "The machine has just corrected my recollection of when we last met. I’ve just corrected its recollection of who was there."
hackerNewsID = "50910476"
images = ["/share/shared-brain.png"]
nextSteps = [
  { label = "Try the search with 156 emoji", url = "/posts/how-to-keep-a-question/", event = "Open search" },
  { label = "Watch Worker Studio in glasses", url = "/projects/tmr/", event = "Open TMR" }
]
tags = ["memory", "language", "interaction design"]
+++

I remember a place. Looking through photographs of that place, I recognise a face. Looking at who else appears with that person, I find myself wondering when we were all together for the last time.

I think I know. Then the machine finds a recording of a later gathering I’d completely forgotten about. Listening to it, I recognise the laugh of somebody outside the frame. I tell the machine who else was there.

The machine has just corrected my recollection of *when* we last met. I’ve just corrected its recollection of *who* was there.

**I think we can realise shared brain matter without an implant.**

By *shared* I mean that I can use my faculty of recall to reach something a machine has learnt, and the machine can use its capacity for computation to act on something I remember. Each of us can extend what the other has access to.

What would we need to build a read/write interface like that?

## 1. A structure we can both use

I can find something by remembering where I put it. With an embedding model I can search by describing what I mean. There is a third way of searching that I miss even in quite elaborate AI systems.

When I started looking through the photographs, I couldn’t have described what I was looking for. The question of when we last met hadn’t even occurred to me.

One association was enough to get me started. **At each step, what I could see of the remaining possibilities suggested the next step.**

A great deal of human recall depends on what is available to remind us. In a [classic experiment by Endel Tulving and Zena Pearlstone](https://www.alicekim.ca/7.ET_Pearlstone.pdf), people remembered more words from a list when given the names of the categories the words belonged to.

The part I find particularly exciting is that we can give this way of searching a precise mathematical form.

Take a collection of objects and their properties. Pick a few properties and collect all the objects that have them. The machine can tell you what else they *all* have in common and, more interestingly for someone trying to remember, what would still distinguish *some* of them from the others.

The groups you can describe by combining properties this way, ordered by inclusion, form a complete lattice. This is [formal concept analysis](https://iccl.inf.tu-dresden.de/w/images/4/49/IntroFCA-RW2019.pdf#page=8). You can [try a small example](/posts/how-to-keep-a-question/) in which you have to discard the very clue that got you to the answer.

Here is the first thing we need. One structure accommodates the way I recall things and lets a machine compute each selection deterministically from the same facts and choices. By the time I say *all of us*, the program can have a precise reference to each person I’ve picked out.

## 2. From the biological brain to the digital system

Suppose I recognise the same person in two of those photographs, taken forty years apart. I might have considerable difficulty explaining how I did it.

I can, however, point at the two faces and say *that’s the same person*.

Two gestures and four words give the machine access to a judgement that might owe quite a bit to forty years of acquaintance. Give that person a persistent identity and the machine can connect two entire collections of photographs, recordings and conversations, even if the name has changed and the files have moved.

We already have [prototype glasses through which a machine can follow speech and the scene in front of us](https://deepmind.google/models/project-astra/). The more context we share when I say *that*, the less of it I have to reconstruct in language.

## 3. From the digital system to the biological brain

Think about what happens the *next* time I look for something to do with the person whose laugh I recognised. Among the things I can find is a recording in which that person never appears on screen.

I can now reach it through an association I made only because the machine reminded me of the occasion in the first place.

**A machine can keep expanding the volume of information accessible through associations I already have.**

But how much of that expansion could persist in me once I take off the glasses?

Extended reality lets us edit what we see and hear as it happens. Three ingredients of such a sensory stream editor interest me in particular.

- **Timely feedback.** Even babies [change the way they babble](https://bpb-us-e1.wpmucdn.com/blogs.cornell.edu/dist/0/5427/files/2022/01/2008-Goldstein-Schwade-Psych_Sci.pdf) depending on whether their mothers’ replies are timed to their own babbling or to somebody else’s.
- **Persistence.** In a [study of a wearable camera](https://pubmed.ncbi.nlm.nih.gov/17676536/), a woman with severe memory impairment repeatedly reviewed images of events in her life. She retained memories of those events through three months without seeing the images.
- **Emotional load.** An emotionally charged image can [strengthen or weaken memory for what preceded it](https://pubmed.ncbi.nlm.nih.gov/24311478/), depending on the priority we gave it. Consider the difference between showing me the date of that last gathering and letting me hear five seconds of somebody’s voice.

We can measure the effect of a very simple edit to a visual stream. In [one experiment](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2020.02091/full#F2), people practised pointing through goggles that shifted their view to the right. Twenty minutes after taking them off, they still pointed too far to the left when they couldn’t see their hands.

What happens when we introduce a persistent skew at the level of *meaning*?

Suppose that every time I encounter a particular person, my glasses bring up a few seconds of our last disagreement. Every recording is genuine. The machine can observe my reaction, adjust the timing and choose a more emotionally charged passage. A slight bias in real-time translation might do the job just as well.

How long before the association occurs to me unaided?

It pains me to admit that after a lengthy scrolling session my thumb itches to swipe when somebody is talking too slowly.

The phone can be in another room.

I’m thrilled by the prospect of a machine being able to participate in my recall. I’m considerably less comfortable with the prospect of having to spend years correcting an association in myself that took me a few seconds to correct in the machine.

Scary.

God help us.

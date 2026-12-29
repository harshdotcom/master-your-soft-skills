---
title: Three lengths of one story
lead: Prepare every good story in three sizes: twenty seconds, one minute, three minutes. Then you always have one that fits the room.
one: If it survives without the sentence, cut the sentence.
---
## The sizes

| Length | Words, roughly | For |
|---|---|---|
| **20 seconds** | 50 | the lift, a reply in a meeting |
| **1 minute** | 140 to 160 | an interview, a toast |
| **3 minutes** | 400 to 450 | a talk, a dinner table |

The word counts assume a calm pace of about 150 words a minute. That is a rule of thumb. The [speaking desk](desk.html) measures yours.

## What goes first

1. Names that never come back. "My colleague" is enough.
2. How you got there. Nobody needs the train change.
3. "What I forgot to say..."
4. Anything you find interesting that does not lead to the turn.

```fig w=640 h=170 alt="The same story in three lengths. Someone, wants, but, now shrink. The turn keeps its full length in each."
[['3 min',[120,110,130,90,70]],['1 min',[40,40,46,60,34]],['20 s',[14,16,18,44,16]]].forEach(([n,p],r)=>{let x=70; const y=14+r*50; text(6,y+22,n,{size:16,b:true}); p.forEach((w,i)=>{rect(x,y,w,32,{f:i===3?'acc':i%2?'line':'dim',r:5}); x+=w+4})}); text(70,166,'someone, wants, but, turn, now',{size:14,c:'soft'}); text(634,166,'the turn shrinks least',{size:14,c:'acc',a:'end'})
```

::: scene From three minutes to twenty seconds
"In my first month as a team lead our server failed. I wrote to everybody: 'I don't know this part. Who does?' One colleague wrote: 'Finally somebody asks.' I've started every project with that question since."
:::

## The dinner table rule

A story longer than two minutes needs an invitation. Tell the short one. If somebody asks "And then?", you have your invitation.

::: aloud 60 One minute exactly
Tell your five-beat story from [Five beats](@five-beats). Stop when the clock stops, even in the middle of a sentence. Then do it again and finish at 55 seconds.
:::

::: exercise Cut twenty words
"So basically it was in, I think, 2018 or maybe 2019, anyway, I was working with this guy called Rakesh, a very nice person from Nagpur, and we had to give a presentation."
---
"In 2019 a colleague and I had to give a presentation." If it matters that he is from Nagpur, we will hear it when it matters.
:::

::: quiz An interviewer asks for an example of a mistake you made. Which size?
- [ ] Twenty seconds
- [x] About a minute, turn included
- [ ] Three minutes, so nothing is missing
---
Twenty seconds sounds like dodging, three minutes like a defence. They can always ask for more.
:::

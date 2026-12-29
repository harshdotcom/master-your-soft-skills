---
title: Five beats
lead: You do not need a theory of drama. You need five places to put your feet, always in the same order.
one: Somebody wants something, and something is in the way.
---
## The shape

```fig w=640 h=215 alt="Five beats along a rising and falling line: Someone, Wants, But, Turn, Now."
curve([[40,170],[170,150],[300,190],[430,50],[600,92]],{s:'line',sw:4});
[['Someone','a person,\na place',40,170],['Wants','and it matters',170,150],['But','something\nin the way',300,190],['Turn','the moment it\nchanges',430,50],['Now','what is\ndifferent',600,92]].forEach(([n,t,x,y],i)=>{circle(x,y,11,{f:i===3?'acc':'ink'}); const up=i===2||i===0||i===1; const xx=i===0?6:i===4?634:x, a=i===0?'start':i===4?'end':'middle'; text(xx,i===2?116:i===3?88:i===4?132:i===0?98:y-46,n,{b:true,size:18,a}); text(xx,i===2?136:i===3?108:i===4?152:i===0?118:y-26,t,{c:'soft',size:14,a})})
```

1. **Someone.** One person, in one place, at one time. Usually you.
2. **Wants.** What did they want, and why did it matter?
3. **But.** What stood in the way?
4. **Turn.** The second when something changed: a sentence, a look, a decision.
5. **Now.** What has been different since then?

::: scene All five in under a hundred words
**(Someone)** In my first month as a team lead **(Wants)** I wanted nobody to notice that I was learning. **(But)** Then our server failed, on a Sunday, and I did not know the system. **(Turn)** I wrote in the group: "I don't know this part. Who does?" Three people answered within a minute. One wrote: "Finally somebody asks." **(Now)** Since then I have started every project with that question.
:::

## Find the turn first

Write the turn before anything else. Then ask: what must the listener know so that this moment hits? That is your beginning. Everything else goes.

## When it does not work

| What you notice | What is missing |
|---|---|
| "And then, and then, and then" | **But.** Nothing stands in the way |
| People look puzzled at the end | **Wants.** They never knew what was at stake |
| "Nice... and?" | **Now.** Nothing has changed |
| You feel like a hero, they feel nothing | **But.** It was too easy for you |

::: aloud 60 Five sentences
Take something from last week. Say it in exactly five sentences, one for each beat. Do not add a sixth.
:::

::: exercise Put it in order
"Since then I have read every contract twice." "The hall wanted 80,000 extra on the evening of the wedding." "My sister was getting married and I was in charge of the money." "I found the line on page nine that I had signed." "I wanted one evening without a problem." Which beat is which?
---
Someone: my sister was getting married, I had the money. Wants: one evening without a problem. But: the hall wanted 80,000 extra. Turn: I found the line on page nine. Now: I read every contract twice.
:::

::: quiz You have only three minutes to prepare. Which beat do you write first?
- [ ] Someone
- [x] Turn
- [ ] Now
---
The turn decides which beginning is needed. Starting at the beginning leads to a long beginning.
:::

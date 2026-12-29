---
title: What a group does to a person
lead: Alone, almost everybody sees which lines match. In a room where everybody says the wrong line, a third of the answers go wrong.
one: Say the uncomfortable thing early, and say it calmly.
---
## The lines

```fig w=640 h=190 alt="On the left one line, on the right three lines A, B and C. B has the same length, but four people in a row say A, and the fifth hesitates."
line(70,30,70,150,{s:'ink',sw:5}); text(70,176,'like this one?',{a:'middle',c:'soft',size:14}); [['A',50],['B',30],['C',80]].forEach(([n,y],i)=>{line(190+i*46,y,190+i*46,150,{s:n==='B'?'acc':'soft',sw:5}); text(190+i*46,176,n,{a:'middle',size:15})});
for(let i=0;i<4;i++){ person(390+i*52,186,96,{c:'soft'}); text(390+i*52,66,'"A"',{a:'middle',size:16,c:'soft'}) } person(604,186,96,{c:'acc'}); text(604,66,'"...?"',{a:'middle',size:16,b:true})
```

::: evidence strong Groups bend answers
In the 1950s, 37% of the answers followed a group that was plainly wrong. A Swiss study repeated it in 2023 and got 33%, and still 25% when right answers were paid. ([[asch]]) Turn it round: most answers stayed right, even under pressure.
:::

People go along for two reasons. They think the others may know something. Or they know better and do not want to stand alone. In meetings both sound the same: silence.

## Get the truth out of a group

1. **Write first, talk second.** Everybody notes their view for one minute before anyone speaks.
2. **Most senior speaks last.** Once the boss has said "I like it", the discussion is over.
3. **Make disagreement a job.** "Sana, please find the weak point."

::: say Breaking the silence
x (nothing, and a complaint in the corridor afterwards)
o Before we decide: I see one risk we haven't discussed.
? Early, short, about the thing. It gives others courage.
x Everybody agrees, right?
o What would have to be true for this to fail?
? A question that permits doubt.
:::

## Will anybody help?

::: evidence myth "In a crowd nobody helps"
Researchers watched 219 real street conflicts on security cameras in three countries. In nine out of ten, at least one bystander stepped in, and more people present made help more likely. ([[bystander]])
:::

If *you* need help, make it easy: point at one person and give one task. "You, in the blue shirt, please call 112."

::: aloud 20 The early doubt
Say it standing, without apologising first: "Before we decide, I see one risk." Then name a risk in a plan you know. No "maybe it's stupid, but".
:::

::: quiz You lead a meeting and want honest views on your own plan. What do you do?
- [ ] Present it with enthusiasm, then ask for comments
- [x] Ask for written views first and give yours at the end
- [ ] Say that you are open to criticism
---
Saying that you are open costs nothing. Speaking last proves it.
:::

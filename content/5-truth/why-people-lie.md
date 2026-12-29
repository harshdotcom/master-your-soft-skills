---
title: Who lies, and why
lead: "Everybody lies twice a day" is wrong. Most people told no lie yesterday. A few told very many.
one: Most people are honest most of the time. Begin there.
---
## The numbers

::: evidence strong Few people tell most of the lies
In a survey of 1,000 adults in the US, six out of ten said that they had told no lie in the last 24 hours. About half of all lies came from 5% of the people. ([[serota]]) A later study followed 632 people for 91 days and found the same picture. ([[serota2]]) It is what people say about themselves, so the true number may be higher.
:::

```fig w=640 h=130 alt="A hundred small squares stand for a hundred people. Five of them are marked: they tell about half of all lies."
for(let i=0;i<100;i++){ rect(10+(i%25)*17,14+Math.floor(i/25)*22,12,15,{f:i<5?'acc':'line',r:3}) } text(452,40,'5 people tell',{size:16}); text(452,62,'about half of all lies',{size:16,b:true}); text(10,122,'100 adults',{size:14,c:'soft'}); 
```

## The reasons

People were asked in five countries why they had lied. The same reasons appeared everywhere: hiding a mistake, gaining something, protecting others, being polite, looking good, joking, and sometimes to hurt. ([[liemotive]])

In diaries, about a quarter of the lies were told for somebody else's sake. ([[liediary]])

| Reason | What it sounds like | What is underneath |
|---|---|---|
| Hiding | "The mail must have got lost" | fear of trouble |
| Looking good | "I've read it, of course" | shame |
| Politeness | "No, I love it!" | wish for peace |
| Gain | "It was never in an accident" | greed |

## What to do with this

If you want fewer lies around you, make the truth cheaper. A child who is shouted at for a broken glass learns to hide glasses. So does an employee.

::: say Make the truth cheap
x Who did this?!
o Something went wrong. I'd like to understand how. Nobody is in trouble for telling me.
? Say it only if you will keep to it.
x Don't lie to me!
o If something didn't work out, I'd rather know today than next week.
? You describe what you want instead of what you fear.
:::

::: exercise Your last one
What was the last thing you said that was not true? Which of the reasons was it? What would the true sentence have cost?
---
Often less than you thought. See [Honest and kind](@kind-truth).
:::

::: quiz You start in a new team. What is a sensible first assumption?
- [ ] Trust no one until they prove themselves
- [x] Most people here mostly tell the truth, and I check what matters
- [ ] Everybody lies a little, so it does not matter
---
Suspicion of everybody costs you nineteen honest people and still does not protect you from the twentieth. Checking does.
:::

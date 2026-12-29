---
title: How sure is that?
lead: Some advice in this course rests on dozens of studies, some on one, and some is only custom. You should always know which is which.
one: Ask "how do we know?" before you ask "how do I use it?"
---
## Five verdicts

```fig w=640 h=250 alt="Five verdicts: strong with four dots, mixed with two, weak with one, myth crossed out, custom for conventions such as dress codes."
[['Strong',4,'Several good studies agree. Use it.'],['Mixed',2,'Studies disagree, or the effect is small. Use it lightly.'],['Weak',1,'Little or poor evidence. Do not rely on it.'],['Myth',0,'Checked, and not true as it is usually told.'],['Custom',-1,'A habit people share, like a dress code. No study needed.']].forEach(([n,k,t],i)=>{const y=34+i*46; text(10,y,n,{b:true,size:18}); if(k>=0) for(let j=0;j<4;j++) circle(112+j*17,y-6,5.5,{f:j<k?'acc':'line'}); text(200,y,t,{c:'soft',size:16}); if(i<4) line(10,y+16,630,y+16,{sw:1})})
```

## Why famous studies fall

::: evidence strong Many psychology findings shrink when repeated
In 2015 a large team repeated 100 published studies as exactly as they could. In the originals, 97% had found a clear effect. In the repeats, 36% did, and the effects were on average about half the size. ([[osc]]) That does not mean the other 64% are false. One failed repeat is not a proof either. It means that one exciting study is a beginning, not a fact.
:::

## What to do with that

- **Strong**: build a habit on it.
- **Mixed**: try it, watch what happens with your own people, keep it if it helps.
- **Weak or myth**: stop repeating it. Correcting one number that you used to quote is a good exercise in honesty.
- **Custom**: learn it as you learn a language. Then you can choose when to break it.

An average is not a person. Even a strong finding tells you what happens more often, never what this one colleague will do.

The [evidence sheet](evidence-sheet.html) lists the checked claims of the course with their verdicts.

::: quiz A friend says: "A study proved that standing like a hero raises your testosterone." Best first question?
- [ ] "Which pose exactly?"
- [x] "Did it work again when others repeated it?"
- [ ] "Was the study in a famous journal?"
---
Famous journals also print findings that fall later. The one about the pose is an example: see [Posture](@posture).
:::

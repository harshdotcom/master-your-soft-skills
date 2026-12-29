---
title: Fit is almost everything
lead: No brand and no price can save clothes that do not fit. And hardly any clothes fit straight from the shop.
one: Buy for the shoulders. Alter the rest.
---
## Five places to look

```fig w=640 h=300 alt="A jacket with five marks: shoulder seam at the end of the shoulder, collar touching the shirt collar, a little room at the chest, a strip of shirt cuff showing, hem covering the seat."
at(210,20,1.1,wear.jacket()); const L=(x1,y1,x2,y2,t,a,s)=>{circle(x1,y1,5,{f:'acc'}); line(x1,y1,x2,y2,{s:'acc',sw:1.5}); text(x2+(a==='end'?-8:8),y2+5,t,{size:15,a}); if(s) text(x2+(a==='end'?-8:8),y2+25,s,{size:13,c:'soft',a})};
L(252,86,186,60,'Shoulder','end','seam ends where you end'); L(336,62,470,44,'Collar','start','lies close, no gap'); L(290,170,186,160,'Chest','end','room for a flat hand'); L(414,246,470,226,'Cuff','start','1 to 1.5 cm of shirt'); L(258,276,186,262,'Length','end','covers the seat')
```

1. **Shoulder.** The seam ends at the end of your shoulder. If it hangs over or a dent appears below it, leave it. This is the one thing that a tailor can hardly repair. ([[suitfit]])
2. **Collar.** The jacket collar touches the shirt collar all the way round.
3. **Chest.** When it is buttoned, you can pull it about 5 cm away from you. ([[suitfit]]) If an X of wrinkles appears at the button, it is too tight.
4. **Sleeve.** About 1 to 1.5 cm of shirt cuff shows. Style guides argue about the exact figure. ([[sleeve]])
5. **Length.** The jacket covers your seat.

## Trousers

```fig w=640 h=220 alt="Three trouser hems over a shoe: no break, slight break with one small fold, full break with a deep fold."
[['none','No break','clean, modern'],['slight','Slight break','always right'],['full','Full break','older, softer look']].forEach(([k,n,s],i)=>{at(50+i*200,0,.95,wear.hem(k)); text(115+i*200,184,n,{a:'middle',b:true,size:16}); text(115+i*200,206,s,{a:'middle',size:14,c:'soft'})})
```

The *break* is the fold where the trousers meet the shoe. ([[break]]) If you are not sure, take a slight one. They sit at the waist without a belt. If the pockets gape, they are too tight at the hip.

## Shirts

Buttoned at the top, one or two fingers fit between collar and neck. The shoulder seam sits on the edge of the shoulder. The cuff ends where the thumb begins. ([[shirtfit]])

::: say At the tailor's
x Make it smaller, please.
o Please take in the waist by two centimetres. The shoulders stay.
? Say where and how much.
x Is it okay like this?
o I'd like to sit down and raise my arms before you sew it.
? Fit is decided when you move, not in front of the mirror.
:::

::: evidence custom All of this is convention
No study says that 1.5 cm of cuff is better than 2.5 cm. These are habits that have proved themselves over many decades, and they change slowly. Know them. Then you can choose to break them.
:::

::: exercise Ten minutes in front of the wardrobe
Try on your three most-worn shirts. Check shoulder, collar, sleeve. Three piles: fits, to the tailor, give away.
---
Many shirts are bought a size too large. If the middle pile is the biggest, that is good news: alterations are cheap.
:::

::: quiz In the shop the jacket fits perfectly at the waist, but the shoulders are too wide. What do you do?
- [ ] Buy it, a tailor will do it
- [x] Leave it
- [ ] Buy it and wear a jumper underneath
---
The other way round would be fine: right shoulders and a waist that is too wide are quickly altered.
:::

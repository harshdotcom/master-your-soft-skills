---
title: Jacket and suit: the few rules
lead: Suits look complicated. In truth there are nine small rules, and five of them concern buttons.
one: Standing: closed. Sitting: open. The bottom button: never.
---
## The buttons

```fig w=640 h=200 alt="Three jackets as button rows. Two buttons: top closed, bottom open. Three buttons: top optional, middle closed, bottom open. Double-breasted: always closed."
[['Two buttons',[1,0]],['Three buttons',[.5,1,0]],['Double-breasted',null]].forEach(([n,b],i)=>{const x=110+i*210; path(`M${x-62} 12 L${x-50} 160 L${x+50} 160 L${x+62} 12`,{f:'panel'}); path(`M${x-30} 12 L${x} ${i===1?56:76} L${x+30} 12`,{s:'soft',sw:2}); if(b) b.forEach((v,k)=>{const y=(i===1?64:84)+k*30; circle(x,y,7,{f:v===1?'acc':'none',s:v===1?'acc':'soft',sw:2}); text(x+16,y+5,v===1?'closed':v?'if you like':'open',{size:14,c:v===1?'ink':'soft'})}); else {[0,1,2].forEach(k=>{circle(x-14,66+k*30,6,{f:k===1?'acc':'none',s:k===1?'acc':'soft',sw:2}); circle(x+16,66+k*30,6,{f:k===1?'acc':'none',s:k===1?'acc':'soft',sw:2})}); text(x,148,'always closed',{size:14,a:'middle'})} text(x,190,n,{a:'middle',b:true,size:16})})
```

- **Two buttons:** the upper one when you stand. Never the lower one.
- **Three buttons:** the middle one, the top one if you like, never the bottom one.
- **Double-breasted:** closed, also when you sit.
- **Waistcoat:** the lowest one stays open.
- **When you sit down**, open it. When you stand up, close it. ([[buttons]])

People like to say that a fat king could no longer close his last button. It is a nice story, and nobody can prove it.

## The rest

1. **Cut the threads.** Vents and pockets of a new jacket are sewn together with a white cross. Remove the threads, and the label on the sleeve too.
2. **Leave the outer pockets empty.** Phone and keys ruin the shape.
3. **Socks** to the knee, or at least so long that no leg shows when you sit. Colour like the trousers.
4. **Pocket square:** white, folded straight, one centimetre visible. Never from the same fabric as the tie.

## One suit

If you own only one: navy, plain, two buttons, light wool that you can wear for ten months of the year. With it you go to an interview, to a wedding, to a funeral and to court. The jacket alone also goes with grey trousers.

::: evidence custom Where these rules apply
They come from British and American tailoring. In many offices, a clean shirt without a jacket is completely right today. Find out what people wear there. Then one step better.
:::

::: exercise One minute of buttons
Put on a jacket. Stand up, close, sit down, open. Ten times.
---
After ten times your hand does it alone. That small movement does more for the impression of ease than a new tie.
:::

::: quiz You are sitting at dinner in a suit with two buttons. Which is closed?
- [ ] The upper one
- [ ] Both
- [x] None
---
Closed, it creases and pulls at your belly. When you stand up for the toast, close the upper one.
:::

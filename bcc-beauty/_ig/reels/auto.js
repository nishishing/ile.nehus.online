// 下書き（drafts/<sid>.json）の要点3つと選び分けから、5.2〜14.2秒の2場面を作る。make_auto.py が書く html から呼ばれる
function autoReel(C,D){
  const add=h=>document.body.insertAdjacentHTML("beforeend",h);
  const fit=(s,max,w)=>Math.min(max,Math.floor(w/[...s].length));
  add(`<div class="layer dark" id="s3"><div class="dgrid" id="g3"></div><div class="blob" id="b3"></div><div id="ps"></div><div class="h" id="h3" style="font-size:${fit(D.head,76,960)}px">${D.head}</div><div id="cards">${D.cards.map((c,i)=>`<div class="pc"><b>0${i+1}</b><small>${c[0]}</small><p style="font-size:${fit(c[1],56,700)}px">${c[1]}</p></div>`).join("")}</div></div>
  <div class="layer white" id="s4"><div class="grid" id="g4"></div><div class="h" id="h4" style="font-size:${fit(D.chHead,76,960)}px">${D.chHead}</div><div id="rows">${D.pairs.map(p=>`<div class="cr${p[1].includes(C.me)?" me":""}"><small style="font-size:${fit(p[0],36,760)}px">${p[0]}</small><p style="font-size:${fit(p[1],52,760)}px">→ ${p[1]}</p></div>`).join("")}</div></div>`);
  const cards=[...document.querySelectorAll(".pc")],rows=[...document.querySelectorAll(".cr")];
  const P=[...Array(46)].map(()=>{const d=document.createElement("div");d.className="pt";$("ps").appendChild(d);return{d,x:Math.random()*1080,y:Math.random()*1920,s:.4+Math.random()};});
  C.scenes=[{id:"s3",a:5.2,b:10.4,dark:1,draw(u){
      $("g3").style.transformOrigin="50% 80%";$("g3").style.transform=`perspective(900px) rotateX(58deg) translateY(${u*70}px)`;$("b3").style.transform=`translate(90px,${450+Math.sin(u*1.3)*60}px)`;
      P.forEach(p=>{p.d.style.transform=`translate(${p.x}px,${(p.y-u*90*p.s+1920)%1920}px)`;p.d.style.opacity=.25+.5*p.s/1.4;});
      $("h3").style.opacity=cl(u,0,.3);$("h3").style.transform=`translateY(${(1-eo(cl(u,0,.4)))*-60}px)`;
      cards.forEach((c,i)=>{const a=.35+i*1.1,k=eo(cl(u,a,a+.7));c.style.opacity=cl(u,a,a+.15);
        c.style.transform=`perspective(1400px) translateY(${(1-k)*300}px) translateZ(${(1-k)*-600}px) rotateX(${(1-k)*-75}deg) rotateY(${Math.sin(u*.8+i)*3}deg)`;
        c.classList.toggle("on",u>a+.5&&u<a+1.6);c.querySelector("b").style.transform=`scale(${back(cl(u,a+.4,a+.8))})`;});}},
    {id:"s4",a:10.4,b:14.2,draw(u){
      $("g4").style.transform=`translateY(${u*-60}px)`;$("h4").style.opacity=cl(u,0,.3);$("h4").style.transform=`translateY(${(1-eo(cl(u,0,.4)))*-60}px)`;
      rows.forEach((r,i)=>{const k=eo(cl(u,.3+i*.25,.9+i*.25));r.style.opacity=cl(u,.3+i*.25,.5+i*.25);
        const me=r.classList.contains("me"),h=me?eo(cl(u,1.9,2.3)):0;
        r.style.transform=`perspective(1400px) translateX(${(1-k)*900}px) rotateY(${(1-k)*-40}deg) scale(${1+h*.06})`;
        r.style.background=me?`rgba(13,17,23,${h})`:"#fff";r.style.color=h>.5?"#fff":"#0d1117";r.style.opacity=me||u<1.9?r.style.opacity:Math.min(+r.style.opacity,1-.55*cl(u,1.9,2.3));});}}];
  kit(C);
  $("ask").style.fontSize=fit(C.ask,92,980)+"px";render(0);
}

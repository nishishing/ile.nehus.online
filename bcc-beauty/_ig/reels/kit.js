// リール共通（冒頭のたたみかけ・一言・締め）。各 html は CFG と scenes を渡す。録画は rec.mjs（render(t) を1コマずつ呼ぶ）
const $=id=>document.getElementById(id);
const cl=(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a)));
const eo=x=>1-Math.pow(1-x,3), eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const back=x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
function kit(C){
  const add=h=>document.body.insertAdjacentHTML("beforeend",h);
  add(`<div class="layer dark" id="s1"><div class="dgrid" id="g1"></div><div id="slam"><small id="slamS"></small><span id="slamW" style="display:inline-block"></span></div><div id="stack">${C.words.map(w=>`<span class="chip">${w[0]}</span>`).join("")}</div><div id="ask">${[...C.ask].map(c=>`<span>${c}</span>`).join("")}</div></div>
  <div class="layer white" id="s2"><div class="grid" id="g2"></div><div class="blob" id="b1" style="width:700px;height:700px;background:#cfe3f6"></div><div id="say">${C.say.map((l,i)=>`<span class="ln"><span class="sl">${i==C.mark?`<span class="mark" id="mk">${l}</span>`:l}</span></span>`).join("")}</div></div>
  <div class="layer dark" id="s9"><div class="dgrid" id="g9"></div><div class="blob" id="b9"></div><div id="big" style="font-size:${C.nameSize}px">${C.name}</div><div id="kind">${C.kind}</div><div id="tag"><span id="tg1">${C.end[0]}</span><br><span class="mk" id="tg2">${C.end[1]}</span></div><div id="cta">プロフィールのリンクから</div></div>
  <div id="logo">BCC</div><div id="flash"></div>`);
  const chips=[...document.querySelectorAll("#stack .chip")],asks=[...document.querySelectorAll("#ask span")],sl=[...document.querySelectorAll(".sl")];
  const E=C.endAt, scenes=[{id:"s1",a:0,b:3.2,dark:1},{id:"s2",a:3.2,b:5.2},...C.scenes,{id:"s9",a:E,b:99,dark:1}];
  window.render=t=>{
    let fl=0;
    scenes.forEach(s=>{const on=t>=s.a&&t<s.b;$(s.id).style.display=on?"block":"none";
      if(s.a>0&&s.id!="s2"){const d=t-s.a;if(d>=0&&d<.18)fl=Math.max(fl,.8*(1-d/.18));}
      if(on){$("logo").style.color=s.dark?"#fff":"#0d1117";if(s.draw)s.draw(t-s.a);}});
    $("flash").style.opacity=fl;
    if(t<3.2){
      $("g1").style.transform=`translateY(${t*-40}px)`;
      const D=.5,k=Math.min(3,Math.floor(t/D)),lt=t-k*D;
      if(t<2){const s=lt<.16?2.2-1.2*eo(lt/.16):1+.04*(lt-.16),sh=lt<.12?(1-lt/.12)*18:0;
        $("slamW").textContent=C.words[k][0];$("slamS").textContent=C.words[k][1];
        $("slamW").style.fontSize=Math.min(290,940/[...C.words[k][0]].length)+"px";
        $("slam").style.opacity=t==0?1:cl(lt,0,.05);$("slam").style.transform=`translate(${(Math.random()-.5)*sh}px,${(Math.random()-.5)*sh}px) scale(${t==0?1:s})`;
        $("stack").style.opacity=$("ask").style.opacity=0;
      }else{const u=t-2;$("slam").style.opacity=0;$("stack").style.opacity=$("ask").style.opacity=1;
        chips.forEach((c,i)=>{c.style.transform=`scale(${back(cl(u,i*.05,i*.05+.3))})`;c.style.opacity=cl(u,i*.05,i*.05+.1);});
        asks.forEach((e,i)=>{const k=cl(u,.15+i*.035,.35+i*.035);e.style.transform=`translateY(${(1-eo(k))*80}px)`;e.style.opacity=k;});}
    }else if(t<5.2){const u=t-3.2;
      $("s2").style.clipPath=`circle(${eo(cl(u,0,.45))*1300}px at 540px 960px)`;
      $("g2").style.transform=`translate(${u*-30}px,${u*-50}px)`;$("b1").style.transform=`translate(${200+u*80}px,${600-u*60}px)`;
      sl.forEach((e,i)=>{e.style.transform=`translateY(${(1-eo(cl(u,.15+i*.17,.55+i*.17)))*160}px)`;});
      $("mk").style.backgroundSize=`${eo(cl(u,.8,1.2))*100}% 100%`;$("say").style.transform=`scale(${1+u*.02})`;
    }else if(t>=E){const u=t-E;
      $("g9").style.transform=`translateY(${u*-30}px)`;$("b9").style.transform=`translate(90px,400px) scale(${1+u*.1})`;
      $("big").style.letterSpacing=(1-eo(cl(u,0,.7)))*.5+.04+"em";$("big").style.opacity=cl(u,0,.3);$("big").style.filter=`blur(${(1-eo(cl(u,0,.6)))*20}px)`;
      $("kind").style.opacity=cl(u,.35,.65);$("tg1").style.opacity=cl(u,.6,.9);$("tg2").style.opacity=cl(u,.85,1.15);$("tg2").style.backgroundSize=`${eo(cl(u,1.1,1.5))*100}% 100%`;
      $("cta").style.transform=`translateX(-50%) scale(${back(cl(u,1.4,1.8))*(1+.035*Math.sin(Math.max(0,u-1.8)*6))})`;$("cta").style.opacity=cl(u,1.4,1.5);
    }
  };render(0);
}

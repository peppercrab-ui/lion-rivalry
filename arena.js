/* Pure calculations, shared by the court and the rating tracker. */
const Arena=(()=>{
  const pct=p=>(p*100).toFixed(1)+'%', signed=x=>(x>0?'+':'')+x;
  const q=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const sum=(a,f)=>a.reduce((n,x)=>n+f(x),0);
  const formatDate=d=>d.split(/[/-]/).slice(1).map(i=>+i).join('/');
  function series(p){
    const part=t=>[1,4,10,20].map((c,i)=>c*t**4*(1-t)**i);
    const a=part(p),b=part(1-p);
    return {a,b,p:a.reduce((v,w)=>v+w,0)};
  }
  function point(m,a){return !m.handicap?0:m.handicapGiver===a?m.handicap:-m.handicap}
  function odds(rows,a,h){
    const near=rows.filter(m=>Math.abs(point(m,a)-h)<=1);
    const exact=near.filter(m=>point(m,a)===h);
    let won=0,total=0;
    near.forEach(m=>{
      const w=point(m,a)===h?1:0.5;
      won+=w*(m.playerA===a?m.aGames:m.bGames);
      total+=w*(m.aGames+m.bGames);
    });
    const p=(won+2)/(total+4);
    return {...series(p),game:p,n:near.length,k:exact.length,w:exact.filter(m=>m.winner===a).length,ok:near.length>=5&&exact.length>0};
  }
  function test(rows,a){
    let n=0,brier=0;
    for(let i=5;i<rows.length;i++){
      const r=rows[i],out=odds(rows.slice(0,i),a,point(r,a));
      if(!out.ok)continue;
      n++;brier+=(out.p-Number(r.winner===a))**2;
    }
    return n?{n,brier:brier/n}:null;
  }
  function wilson(w,n){
    if(!n)return null;
    const z=1.96,p=w/n,c=(p+z*z/(2*n))/(1+z*z/n),r=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/(1+z*z/n);
    return [Math.max(0,c-r),Math.min(1,c+r)];
  }
  function timeline(batches){
    const byDay=new Map();
    for(const b of batches.filter(x=>x.ratingStatus==='已确认'&&Number.isFinite(x.end)&&Number.isFinite(x.start))){
      const id=Date.parse(b.date.replaceAll('/','-').split('-').map(x=>x.padStart(2,'0')).join('-')+'T00:00:00Z');
      if(!byDay.has(id))byDay.set(id,[]);
      byDay.get(id).push(b);
    }
    const results=[];
    for(const day of [...byDay.keys()].sort((a,b)=>a-b)){
      const rest=[...byDay.get(day)];
      while(rest.length){
        const last=results[results.length-1];
        const i=rest.findIndex(x=>x.start===last?.end);
        const j=rest.findIndex(x=>!rest.some(y=>y!==x&&y.end===x.start));
        const chosen=rest.splice(i>=0?i:Math.max(0,j),1)[0];
        results.push({...chosen,bridged:last&&last.end===chosen.start});
      }
    }
    return results;
  }
  const intro=(t,l)=>`<div class="a-head"><h2>${t}</h2><span>${l}</span></div>`;
  const stat=(x,y)=>`<div><b>${x}</b><span>${y}</span></div>`;
  const root=()=>document.getElementById('court');
  function league(all,active,next,players,onPick){
    const pairs=new Map();
    for(const m of all){if(!pairs.has(m.pairKey))pairs.set(m.pairKey,[]);pairs.get(m.pairKey).push(m)}
    if(!all.length){root().textContent='还没有对阵记录。';return}
    const key=pairs.has(active)?active:all[all.length-1].pairKey;
    if(active!=="all"&&!pairs.has(active)){
      root().innerHTML='<div class="blankcase"><h2>这组还没有正式交手</h2><p>不借用其他选手的战绩推演。可返回联赛总览。</p><button id="resume">返回最近一组</button></div>';
      q('#resume').onclick=()=>onPick("all");return
    }
    const rows=pairs.get(key),d=next(key),a=d.playerA,b=d.playerB,an=esc(a),bn=esc(b),w=rows.filter(m=>m.winner===a).length;
    const h0=!d.handicap?0:d.giver===a?d.handicap:-d.handicap;
    const text=h=>!h?'分先':(h>0?an:bn)+'让 '+Math.abs(h)+' 分';
    const history=rows.map(m=>point(m,a));
    const lo=Math.min(...history,h0),hi=Math.max(...history,h0);
    const back=test(rows,a);
    const opts=[...pairs].sort((x,y)=>y[1].length-x[1].length).map(([k,v])=>`<option value="${esc(k)}" ${key===k?'selected':''}>${esc(v[0].playerA)} 对 ${esc(v[0].playerB)}　${v.length} 场</option>`).join('');
    const trail=rows.slice(-12).map(m=>{
      const forA=m.winner===a;
      const score=m.playerA===a?[m.aGames,m.bGames]:[m.bGames,m.aGames];
      return `<i class="${forA?'':'away'}" title="第${m.pairRound}届 · ${text(point(m,a))} · ${score.join('∶')}">${score.join(':')}</i>`
    }).join('');
    root().innerHTML=`<div class="spectacle fight">
      <div class="arena-line"><span>升降让球制　·　七局四胜</span><select id="duel" aria-label="推演对阵">${opts}</select></div>
      <div class="duel-names"><div>${an}<em>${pct(w/rows.length)} 胜率</em></div><strong>${w} <small>:</small> ${rows.length-w}</strong><div>${bn}<em>${pct(1-w/rows.length)} 胜率</em></div></div>
      <div class="fixture">第 ${d.round} 届　/　${text(h0)} <span>·　按上一场赛后规则</span></div>
      <div class="trail"><span>近 ${Math.min(rows.length,12)} 场</span><div>${trail}</div><span>最新 →</span></div>
    </div>
    <div class="lab">
      <div class="knobs">${intro('让几分，最接近五五开？','比分模拟')}
        <div class="adj"><button type="button" id="minus" aria-label="向左调整一分">−</button><strong id="hand"></strong><button type="button" id="plus" aria-label="向右调整一分">＋</button></div>
        <input aria-label="让分模拟，正数为左方让分" type="range" id="allow" min="${lo}" max="${hi}" step="1" value="${h0}">
        <div class="edges"><span>${text(lo)}</span><span>${text(hi)}</span></div>
        <div class="choices"><button id="resetH">按下届让分</button><button id="evenH">试试最均衡的让分</button></div>
      </div>
      <div id="sim" aria-live="polite"></div>
      <details class="method"><summary>模型怎么算？　${back?`用过去 ${back.n} 场做逐场回测`:'历史样本暂不足'}</summary>
      每场只用这两种参赛身份此前的记录。同一让分的单局计全权，相邻一分计半权，额外加两局胜、两局负作平滑。同档至少一场且相邻合计至少五场才推演。假定每局独立、胜率固定，按先到四胜计算八种比分。均衡按钮从有样本的整数让分里取最接近 50% 的结果。调整不改正式让分。
      ${back?`按录入顺序逐场用此前数据预测当场胜负，Brier 均方误差 ${back.brier.toFixed(3)}，固定五五开为 0.250。${back.brier>=.25?'本组回测没有优于固定五五开，谨慎参考。':'误差越小越好，历史表现不保证将来。'}`:''}</details>
    </div><div class="dock"><b>联赛全库　${all.length} 场 · ${pairs.size} 组</b><a href="#leagueDashboard">选手与矩阵</a>${window.LionPublicData?'':'<a href="#entry">录入新战绩</a>'}<a href="#history">完整战绩 ↓</a></div>`;
    root().removeAttribute('aria-busy');
    q('#duel').onchange=e=>{onPick(e.target.value);q('#duel').focus({preventScroll:true})};
    const slider=q('#allow');
    function draw(h){
      h=Math.max(lo,Math.min(hi,h));slider.value=h;q('#hand').innerHTML=text(h);
      q('#minus').disabled=h===lo;q('#plus').disabled=h===hi;
      const m=odds(rows,a,h);
      const row=(name,p,list,flip)=>`<div class="odds-row"><div><b>${name}</b> ${pct(p)}</div>${list.map((x,i)=>`<div><span>${flip?i+':4':'4:'+i}</span><strong>${pct(x)}</strong><i style="--bar:${100*x/Math.max(...m.a,...m.b)}%"></i></div>`).join('')}</div>`;
      q('#sim').innerHTML=m.ok?`<div class="chance"><span>${an} 胜</span><b>${pct(m.p)}</b><b>${pct(1-m.p)}</b><span>${bn} 胜</span></div><div class="rail"><div style="width:${pct(m.p)}"></div></div><div class="odds">${row(an,m.p,m.a,false)}${row(bn,1-m.p,m.b,true)}</div><p>同档 ${m.k} 场，${an} ${m.w} 胜。计入相邻让分共 ${m.n} 场，打满七局的模型概率 ${pct(m.a[3]+m.b[3])}。</p>`:`<h3>这个让分还缺实战</h3><p>同档 ${m.k} 场，含相邻一分共 ${m.n} 场。至少要有同档 1 场、合计 5 场才估算胜率。</p>`;
    }
    slider.oninput=()=>draw(+slider.value);
    q('#minus').onclick=()=>draw(+slider.value-1);
    q('#plus').onclick=()=>draw(+slider.value+1);
    q('#resetH').onclick=()=>draw(h0);
    const tried=[...new Set(history)].map(h=>({h,...odds(rows,a,h)})).filter(x=>x.ok).sort((x,y)=>Math.abs(x.p-.5)-Math.abs(y.p-.5));
    q('#evenH').disabled=!tried.length;
    q('#evenH').onclick=()=>draw(tried[0].h);
    draw(h0);
  }
  function rating(rows,batches){
    const confirmed=rows.filter(m=>m.ratingStatus==='已确认').sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
    const list=timeline(batches),end=list[list.length-1];
    if(!end){root().textContent='暂无已确认的结算记录。';return}
    const wins=confirmed.filter(r=>r.result==='胜').length;
    const peak=Math.max(...list.flatMap(r=>[r.start,r.end]));
    const max=peak+10,min=Math.min(...list.flatMap(r=>[r.start,r.end]))-12;
    const X=i=>22+650*i/Math.max(1,list.length-1),Y=r=>178-150*(r-min)/(max-min);
    const curve=list.map((d,i)=>i?`<line x1="${X(i-1)}" y1="${Y(list[i-1].end)}" x2="${X(i)}" y2="${Y(d.end)}" stroke="${d.bridged?'#6df7dd':'#9baec7'}" stroke-width="3" ${d.bridged?'':'stroke-dasharray="4 6"'}/>`:'').join('');
    const ticks=list.map((d,i)=>`<g data-step="${i}"><circle cx="${X(i)}" cy="${Y(d.end)}" r="5" fill="#092849" stroke="#7afae2" stroke-width="3"/><circle r="18" cx="${X(i)}" cy="${Y(d.end)}" fill="transparent"><title>${esc(d.date)} · ${d.start} → ${d.end}</title></circle>${i===list.length-1||i%4===0&&i<list.length-1?`<text x="${X(i)}" y="210" text-anchor="middle">${formatDate(d.date)}</text>`:''}</g>`).join('');
    root().innerHTML=`<div class="spectacle climb"><div class="a-score"><div class="datechip">正式结算　·　截至 ${esc(end.date)}</div><div class="points">${end.end}<sup>${signed(end.end-end.start)}</sup></div>
      <div class="goal">冲击 1700　/　${end.end>=1700?'已达成':'还差 '+(1700-end.end)+' 分'}</div>
      <div class="a-stats">${stat(peak,'区间最高分')}${stat(confirmed.length,'已确认场次')}${stat(pct(wins/confirmed.length),'确认场胜率')}</div>
      ${rows.length>confirmed.length?`<small>另有 ${rows.length-confirmed.length} 场待确认，未计入上方数据和推演。</small>`:''}</div>
      <div class="climbviz"><div class="plothead"><div>结算轨迹　<span>${list.length} 批</span></div><div><button id="prevD" aria-label="前一批">←</button> <button id="nextD" aria-label="后一批">→</button></div></div>
      <svg viewBox="-12 0 725 225" class="batch-plot" role="img" aria-label="各批赛后积分，点击节点查看该批详情">
      ${[0,1,2,3].map(i=>`<line x1="8" x2="697" y1="${28+i*50}" y2="${28+i*50}" stroke="#ffffff25" stroke-dasharray="3 4"/>`).join('')}
      ${curve}${ticks}<g id="cursor" pointer-events="none"><circle r="13" fill="#67eada42"/><circle r="6" fill="#fff"/><text id="flag" x="0" y="-16" text-anchor="middle"></text></g></svg>
      <div class="plotfoot"><span id="selectedD" aria-live="polite"></span><button id="detailD">看当日战绩 ↗</button></div>
      <small>每个点是一次正式结算。虚线表示两批分数不衔接，同日分场计。</small></div></div>
      <div class="lab aim"><div class="knobs">${intro('遇到这个分段，能赢几场？','对手模拟')}
        <div class="adj"><button id="minus" aria-label="对手减五十分">−</button><strong id="hand"></strong><button id="plus" aria-label="对手加五十分">＋</button></div>
        <input id="allow" type="range" min="1200" max="2000" step="25" value="1600" aria-label="对手积分中心">
        <div class="edges"><span>1200</span><span>2000</span></div>
        <div class="choices"><button id="last" aria-pressed="true">最近 90 天</button><button id="ever" aria-pressed="false">全部已确认</button></div>
      </div><div id="sim" aria-live="polite"></div>
      <details class="method"><summary>如何理解区间与模拟结果</summary>按对手赛前积分选取中心分减 50 至加 49 的历史比赛，从最后一场已确认日倒推 90 个自然日或选全部。给胜、负各加两场作平滑，再乘 10 得到同条件下十场的期望胜场。区间是原始样本胜率的 Wilson 95% 参考区间。反复碰到同一对手、训练进步都会影响估计。样本不足 10 场只报实绩。积分变动是历史合计，模拟不改正式分。</details>
      </div><div class="dock"><b>个人档案</b><a href="#details">状态与复盘</a><a href="#bands">分段热力图</a><a href="#opponentSearchInput">查询对手 ↓</a><a href="#ratingSortSelect">逐场明细 ↓</a></div>`;
    root().removeAttribute('aria-busy');
    let index=list.length-1;
    const pick=i=>{
      index=Math.min(list.length-1,Math.max(0,i));
      const item=list[index],same=list.filter(d=>d.date===item.date);
      q('#cursor').setAttribute('transform',`translate(${X(index)} ${Y(item.end)})`);q('#flag').textContent=item.end;
      q('#selectedD').textContent=`${formatDate(item.date)} ${same.length>1?'第'+(same.indexOf(item)+1)+'场 ':''}　${item.start} → ${item.end}　(${signed(item.end-item.start)})`;
      q('#prevD').disabled=index===0;q('#nextD').disabled=index===list.length-1;
    };
    q('#prevD').onclick=()=>pick(index-1);q('#nextD').onclick=()=>pick(index+1);
    q('#detailD').onclick=()=>openDailyPointModal(list[index].date);
    root().querySelectorAll('[data-step]').forEach(g=>{g.onclick=()=>pick(+g.dataset.step);g.onpointerenter=e=>{if(e.pointerType==='mouse')pick(+g.dataset.step)}});
    pick(index);
    let full=false;
    const slider=q('#allow');
    const recent=confirmed.filter(m=>Date.parse(confirmed[0].date)-Date.parse(m.date)<90*86400000);
    function draw(h){
      slider.value=h;h=+slider.value;q('#hand').textContent=h+' 分';q('#minus').disabled=h<=1200;q('#plus').disabled=h>=2000;
      const pool=full?confirmed:recent;
      const group=pool.filter(m=>m.opponentRating>=h-50&&m.opponentRating<h+50);
      const n=group.length,w=group.filter(m=>m.result==='胜').length,ci=wilson(w,n),rate=n?w/n:0;
      const net=sum(group,x=>x.ratingChange);
      q('#sim').innerHTML=`<div class="sample"><b>对手 ${h-50}–${h+49}</b><span>${full?'全部': '近 90 天'} · ${n} 场</span></div>`+(n?`<div class="result"><b>${pct(rate)}</b>${w} 胜 ${n-w} 负　积分合计 ${signed(net)}</div>
      <div class="interval"><i style="left:${pct(ci[0])};width:${pct(ci[1]-ci[0])}"></i><em style="left:${pct(rate)}"></em></div>
      <div class="edges"><span>0%</span><span>95% 参考区间 ${pct(ci[0])}–${pct(ci[1])}</span><span>100%</span></div>
      <p>${n<10?'样本不足十场，暂不推演。':`同等条件再打 10 场，模型估计平均能赢 <b>${(10*(w+2)/(n+4)).toFixed(1)} 场</b>。`}</p>`:'<p>该范围尚无记录，请试试其他分段。</p>');
    }
    q('#last').onclick=q('#ever').onclick=e=>{full=e.target.id==='ever';q('#last').setAttribute('aria-pressed',!full);q('#ever').setAttribute('aria-pressed',full);draw(slider.value)};
    slider.oninput=()=>draw(slider.value);q('#minus').onclick=()=>draw(+slider.value-50);q('#plus').onclick=()=>draw(+slider.value+50);
    draw(1600);
  }
  return {league,rating,series,odds,wilson,timeline,point,test};
})();
if(typeof module!=='undefined')module.exports=Arena;

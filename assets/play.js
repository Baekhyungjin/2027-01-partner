(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;document.documentElement.classList.add('js');
function seen(el,fn,m){if(!('IntersectionObserver' in window)){fn();return}var o=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting})){o.disconnect();fn()}},{rootMargin:m||'0px 0px -25% 0px'});o.observe(el)}

/* 1. 첫 화면 파형: 손끝, 스크롤, 음악에 반응 */
(function(){var svg=$('.wave');if(!svg||calm)return;var R=$$('rect',svg),n=R.length,base=R.map(function(r){return +r.getAttribute('height')}),cur=base.map(function(){return 5}),vis=true,run=false,born=performance.now();
var px=0,pw=0,held=false,sv=0,ly=scrollY,rip=[],au=$('#bgm'),env='',B=12,F=10;
function band(t,k){var f=Math.min(Math.floor(t*F),env.length/B-2);if(f<0)return 0;var m=t*F-f,a=parseInt(env[f*B+k],36),b=parseInt(env[(f+1)*B+k],36);return (a+(b-a)*m)/35}
function frame(now){if(!vis){run=false;return}var busy=false,play=au&&!au.paused&&env,t=play?au.currentTime:0,age=now-born;
rip=rip.filter(function(r){return now-r.t<1500});pw*=held?.985:.93;sv*=.9;
for(var i=0;i<n;i++){var h=base[i];
if(play){var u=Math.abs(i/(n-1)*2-1)*(B-1),k=Math.min(B-2,Math.floor(u)),v=band(t,k)+(band(t,k+1)-band(t,k))*(u-k);h=6+h*.3+90*v*(.7+.3*Math.sin(i*1.9+t*2.2))}
if(pw>.01){var d=(i-px)/7;h+=64*pw*Math.exp(-d*d)*(.72+.28*Math.sin(i*2.1+now/90))}
if(sv>.01)h+=26*sv*Math.abs(Math.sin(i*.55+now/130));
for(var q=0;q<rip.length;q++){var a=(now-rip[q].t)/1500,e=(Math.abs(i-rip[q].x)-a*70)/5;h+=60*(1-a)*Math.exp(-e*e)}
if(age<i*9){h=5}var g=(h-cur[i])*(h>cur[i]?.24:.13);cur[i]+=g;if(Math.abs(g)>.04||age<i*9)busy=true;
var y=Math.max(4,Math.min(150,cur[i]));R[i].setAttribute('height',y.toFixed(1));R[i].setAttribute('y',(84-y).toFixed(1))}
if(busy||play||pw>.01||sv>.01||rip.length)requestAnimationFrame(frame);else run=false}
function go(){if(!run&&vis){run=true;requestAnimationFrame(frame)}}
var hero=$('.hero');function at(e){var b=svg.getBoundingClientRect();return (e.clientX-b.left)/b.width*n}
hero.addEventListener('pointermove',function(e){px=at(e);pw=Math.min(1,pw+.3);held=true;go()});hero.addEventListener('pointerleave',function(){held=false});
hero.addEventListener('pointerdown',function(e){if(e.target.closest('a,button'))return;rip.push({x:at(e),t:performance.now()});go()});
addEventListener('scroll',function(){sv=Math.min(1,sv+Math.abs(scrollY-ly)/140);ly=scrollY;go()},{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;go()}).observe(svg);
if(au)au.addEventListener('play',function(){if(env)return go();fetch('assets/bgm-wave.txt').then(function(r){return r.ok?r.text():''}).then(function(t){env=t.trim();go()}).catch(function(){})});
go()})();

/* 좁은 화면: 첫 화면을 지나면 음악 단추를 작게 */
(function(){var m=$('#music'),h=$('.hero');if(m&&h&&'IntersectionObserver' in window)new IntersectionObserver(function(e){m.classList.toggle('mini',!e[e.length-1].isIntersecting)}).observe(h)})();

/* 2. 넘겨 보는 책 */
(function(){var box=$('#flip');if(!box)return;var P=box.dataset.pages.split(',').map(Number),L=P.length/2,at=0,cov=$('img',box);
var fb=document.createElement('div');fb.className='fb';fb.setAttribute('role','img');var inn=document.createElement('div');inn.className='fb-in shut';fb.appendChild(inn);
function im(p){return '<img alt="" draggable="false" data-src="assets/flip-'+p+'.webp">'}
inn.innerHTML='<div class="leaf-base">'+im(P[P.length-1])+'</div>';var leaf=[];
for(var i=0;i<L;i++){var d=document.createElement('div');d.className='leaf';d.innerHTML='<span>'+(i?im(P[i*2-1]):'<img alt="" draggable="false" src="'+cov.getAttribute('src')+'">')+'</span><span>'+im(P[i*2])+'</span>';inn.appendChild(d);leaf.push(d)}
var bar=document.createElement('div');bar.className='fb-bar';bar.innerHTML='<button type="button" class="rnd" aria-label="앞으로 넘기기">←</button><output aria-live="polite"></output><button type="button" class="rnd" aria-label="다음 쪽으로 넘기기">→</button>';
box.textContent='';box.appendChild(fb);box.appendChild(bar);var pv=bar.children[0],out=bar.children[1],nx=bar.children[2];
function pose(i,a){leaf[i].style.transform='translateZ('+((a<-90?i+1:L-i)*.6)+'px) rotateY('+a+'deg)'}
function load(){$$('img[data-src]',inn).forEach(function(g){g.src=g.dataset.src;g.removeAttribute('data-src')})}
function set(n){at=Math.max(0,Math.min(L,n));for(var i=0;i<L;i++){leaf[i].classList.remove('drag');pose(i,i<at?-180:0)}inn.classList.toggle('shut',at===0);pv.disabled=at===0;nx.disabled=at===L;
out.textContent=at?(P[at*2-2]-1)+'~'+(P[at*2-1]-1)+'쪽':'책장을 넘겨 보세요';fb.setAttribute('aria-label',at?'책 '+out.textContent+' 펼침면':'책 표지')}
pv.onclick=function(){set(at-1)};nx.onclick=function(){load();set(at+1)};seen(box,load,'300px');
var s=null;fb.addEventListener('pointerdown',function(e){load();s={x:e.clientX,y:e.clientY,d:0,i:-1};});
fb.addEventListener('pointermove',function(e){if(!s)return;var dx=e.clientX-s.x;if(s.i<0){if(Math.abs(dx)<8)return;s.d=dx<0?1:-1;s.i=s.d>0?at:at-1;if(s.i<0||s.i>=L){s=null;return}fb.setPointerCapture(e.pointerId);leaf[s.i].classList.add('drag');inn.classList.remove('shut')}
s.p=Math.max(0,Math.min(1,s.d*(s.x-e.clientX)/(fb.clientWidth*.7)));pose(s.i,s.d>0?-180*s.p:-180+180*s.p)});
fb.addEventListener('pointerup',function(e){if(!s)return;if(s.i<0){var b=fb.getBoundingClientRect();set(at&&e.clientX<b.left+b.width/2?at-1:at+1)}else set(s.p>.22?at+s.d:at);s=null});
fb.addEventListener('pointercancel',function(){if(s){s=null;set(at)}});set(0)})();

/* 3. 여섯 쪽 펼치기 */
(function(){var f=$('#fold');if(!f)return;var b=$$('button',f),cap=$('#foldcap');function on(x){b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});cap.innerHTML='';var s=document.createElement('b');s.textContent=(b.indexOf(x)+1)+'쪽. '+$('em',x).textContent;cap.appendChild(s);cap.appendChild(document.createElement('br'));cap.appendChild(document.createTextNode(x.dataset.t))}
b.forEach(function(x){x.addEventListener('click',function(){on(x)});x.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')on(x)})});
if(!calm){f.classList.add('pre');seen(f,function(){f.classList.remove('pre')})}})();

/* 4. 프롬프트 뽑기 */
(function(){var c=$('#draw');if(!c)return;var btn=$('#drawBtn'),h=$('h4',c),k=$('.k',c),pre=$('pre',c),from=$('.from',c),all=null,used=[],cat='전체',busy=false;
function get(){if(all)return Promise.resolve(all);return fetch('report/index.html').then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html'),nm={gpt:'GPT',gemini:'제미나이',claude:'클로드',modu:'모두의 AI',muse:'뮤즈',pickle:'피클'};
all=$$('.pr',d).map(function(p){var id=p.closest('.panel').id.slice(2);return {id:id,ai:nm[id]||'',k:p.dataset.k,h:$('h4',p).textContent,t:$('pre',p).textContent}});if(!all.length)throw 0;return all})}
$$('#drawCat button').forEach(function(x){x.addEventListener('click',function(){cat=x.dataset.c;$$('#drawCat button').forEach(function(y){y.setAttribute('aria-pressed',y===x)});pick()})});
function pick(){if(busy)return;busy=true;get().then(function(a){var pool=a.filter(function(x){return cat==='전체'||x.k===cat}),left=pool.filter(function(x){return used.indexOf(x)<0});if(!left.length){used=used.filter(function(x){return pool.indexOf(x)<0});left=pool}
var r=left[Math.floor(Math.random()*left.length)];used.push(r);c.classList.remove('idle','hit');
function end(){c.classList.remove('spin');k.textContent=r.k;h.textContent=r.h;pre.textContent=r.t;from.innerHTML='';from.appendChild(document.createTextNode('AI 동향보고서 '));var l=document.createElement('a');l.href='report/index.html#'+r.id;l.textContent=r.ai+' 편';from.appendChild(l);from.appendChild(document.createTextNode('에 실린 프롬프트'));void c.offsetWidth;c.classList.add('hit');btn.textContent='다시 뽑기';busy=false}
if(calm)return end();c.classList.add('spin');var w=45;(function spin(){var x=pool[Math.floor(Math.random()*pool.length)];h.textContent=x.h;k.textContent=x.k;w*=1.17;if(w<230)setTimeout(spin,w);else setTimeout(end,w)})()
}).catch(function(){busy=false;h.textContent='프롬프트를 불러오지 못했습니다';pre.textContent='AI 동향보고서에서 60개를 모두 보실 수 있습니다.'})}
btn.addEventListener('click',pick)})();
})();

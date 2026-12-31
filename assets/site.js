(function(){
document.addEventListener('click',function(e){var b=e.target.closest('[data-copy]');if(!b)return;var t=b.closest('.pr').querySelector('pre').textContent;
function ok(){b.textContent='복사했습니다';b.classList.add('ok');setTimeout(function(){b.textContent='복사하기';b.classList.remove('ok')},1800)}
function old(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;document.body.appendChild(a);a.select();var r=false;try{r=document.execCommand('copy')}catch(x){}a.remove();if(r)ok();else b.textContent='글을 길게 눌러 복사해 주세요'}
if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,old);else old()});
var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));if(!tabs.length)return;
function show(id,jump){var f=tabs.some(function(t){return t.dataset.id===id});if(!f)id='all';tabs.forEach(function(t){var on=t.dataset.id===id;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById('p-'+t.dataset.id).hidden=!on;if(on&&jump){var w=t.parentNode;w.scrollLeft=t.offsetLeft-w.offsetLeft-20}});
if(jump){var y=document.querySelector('.tabs').parentNode;window.scrollTo(0,document.getElementById('panels').getBoundingClientRect().top+window.pageYOffset-document.querySelector('.tabs').offsetHeight-(window.innerWidth>640?64:0))}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-id]');if(b){history.replaceState(null,'','#'+b.dataset.id);show(b.dataset.id,true)}
var f=e.target.closest('[data-f]');if(f){var p=f.closest('.panel');p.querySelectorAll('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',x===f)});p.querySelectorAll('.pr').forEach(function(x){x.style.display=(f.dataset.f==='전체'||x.dataset.k===f.dataset.f)?'':'none'})}});
tabs.forEach(function(t,i){t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;var n=tabs[(i+d+tabs.length)%tabs.length];n.focus();n.click()})});
var h=location.hash.slice(1);show(h||'all',!!h);window.addEventListener('hashchange',function(){show(location.hash.slice(1),true)});
})();
(function(){var a=document.getElementById('bgm'),b=document.getElementById('music'),t=document.getElementById('musicText');if(!a||!b)return;
a.volume=.4;function ui(){b.classList.toggle('on',!a.paused);t.textContent=a.paused?'음악 듣기':'음악 끄기'}
a.addEventListener('play',ui);a.addEventListener('pause',ui);a.addEventListener('error',function(){b.classList.remove('on');t.textContent='음악을 불러오지 못했습니다'});
b.addEventListener('click',function(){if(a.paused){t.textContent='불러오는 중';var p=a.play();if(p)p.catch(ui)}else a.pause()});
})();

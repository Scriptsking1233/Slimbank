/* SlimBANK NEXT — non-destructive profile + interface enhancement */
(function () {
  'use strict';
  var paths = {
    badge:'<path d="M12 2.5 14.7 5l3.7-.1.6 3.6 2.6 2.6-2.6 2.6-.6 3.6-3.7-.1L12 20l-2.7-2.8-3.7.1-.6-3.6L2.4 11l2.6-2.5.6-3.6 3.7.1z"/><path d="m8.7 11 2.1 2.1 4.5-4.5"/>',
    user:'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.5-4.2 3.3-6.1 7.5-6.1s7 1.9 7.5 6.1"/>',
    pencil:'<path d="m4 20 4.3-1 10.1-10.2a2.1 2.1 0 0 0-3-3L5.3 16z"/><path d="m13.6 7.6 3 3"/>',
    copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    link:'<path d="M10 13.5a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 10.5a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1"/>',
    phone:'<path d="M6 3h4l1 5-2.4 1.5a14 14 0 0 0 5.9 5.9L16 13l5 1v4a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
    location:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
    shield:'<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5z"/><path d="m9 12 2 2 4-4"/>',
    crown:'<path d="m3 8 4 4 5-8 5 8 4-4-2 12H5z"/>',
    spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
    arrowDown:'<path d="M12 3v17m-7-7 7 7 7-7"/>',
    arrowUp:'<path d="M12 21V4m-7 7 7-7 7 7"/>',
    wallet:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M3 10h18m-14-4V4h12"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    gift:'<rect x="3" y="10" width="18" height="11" rx="2"/><path d="M12 10v11M2 10h20M12 10c-6 0-7-2-7-4a2 2 0 0 1 4-1c1 1 3 5 3 5zm0 0c6 0 7-2 7-4a2 2 0 0 0-4-1c-1 1-3 5-3 5z"/>',
    chart:'<path d="M3 20h18M5 16l5-5 4 3 6-8"/><path d="M16 6h4v4"/>',
    close:'<path d="M5 5 19 19M19 5 5 19"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>'
  };
  function icon(name) {return '<svg class="next-svg" viewBox="0 0 24 24" aria-hidden="true">'+(paths[name]||paths.info)+'</svg>';}
  function safe(v) {return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function cash(n){var val=Number(n)||0;return val.toLocaleString('ru-RU',{maximumFractionDigits:0})+' ₽';}
  function user(){try{return window.SLIM_HOOKS&&window.SLIM_HOOKS.user&&window.SLIM_HOOKS.user();}catch(e){return null;}}
  function notify(s){var el=document.createElement('div');el.className='next-toast';el.textContent=s;document.body.appendChild(el);setTimeout(function(){el.remove();},2600);}
  function copy(s){if(!s){notify('Нет данных для копирования');return;}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(function(){notify('Скопировано');},function(){fallback();});}else fallback();function fallback(){var a=document.createElement('textarea');a.value=s;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');notify('Скопировано');}catch(e){notify('Копирование недоступно');}a.remove();}}
  function make(){var pane=document.querySelector('.tabpane[data-pane="profile"] .pr-panel');if(!pane||document.getElementById('nextProfile'))return;
    var cover=pane.querySelector('.pr-cover');if(cover){var badge=document.createElement('span');badge.className='next-banner-label';badge.innerHTML=icon('spark')+' SLIMBANK · MEMBER PROFILE';cover.appendChild(badge);}
    var host=document.createElement('div');host.id='nextProfile';host.innerHTML='\
      <div class="next-layout">\
       <section class="next-card"><h4 class="next-title">'+icon('user')+' О себе</h4><div id="nextBio" class="next-bio">Расскажите о себе...</div><div class="next-actions">\
       <button type="button" class="next-action" id="nextEdit">'+icon('pencil')+' Редактировать описание</button>\
       <button type="button" class="next-action" id="nextCopy">'+icon('copy')+' Копировать @username</button>\
       <button type="button" class="next-action" id="nextShare">'+icon('link')+' Поделиться профилем</button>\
       </div></section>\
       <section class="next-card"><h4 class="next-title">'+icon('info')+' Информация</h4><div class="next-info" id="nextDetails"></div></section>\
       <section class="next-card"><div class="next-mini-header"><h4 class="next-title">'+icon('crown')+' Уровень коллекционера</h4><span class="next-level" id="nextLevel">1 LVL</span></div>\
       <div class="next-meter"><span id="nextMeter" style="width:0%"></span></div><div class="next-level-desc" id="nextProgress"></div><div class="next-badges" id="nextBadges"></div></section>\
       <section class="next-card"><h4 class="next-title">'+icon('clock')+' Активность счёта</h4><p class="next-sub">Последние операции в симуляторе</p><div class="next-activity" id="nextActivity"></div></section>\
      </div>';
    var stats=pane.querySelector('.pr-stats');if(stats)stats.insertAdjacentElement('afterend',host);else pane.appendChild(host);
    host.querySelector('#nextEdit').addEventListener('click',editBio);
    host.querySelector('#nextCopy').addEventListener('click',function(){var u=user();copy(u&&u.username?'@'+u.username:'');});
    host.querySelector('#nextShare').addEventListener('click',function(){var u=user();if(!u)return;var label='Профиль SlimBANK: '+[u.first,u.last].filter(Boolean).join(' ')+(u.username?' (@'+u.username+')':'');if(navigator.share){navigator.share({title:'SlimBANK',text:label}).catch(function(){});}else copy(label);});
  }
  function row(k,v,ic){return '<div class="next-info-row"><div class="next-info-icon">'+icon(ic)+'</div><div style="min-width:0"><div class="next-info-label">'+safe(k)+'</div><div class="next-info-value">'+safe(v||'Не указано')+'</div></div></div>';}
  function paint(){var u=user(),root=document.getElementById('nextProfile');if(!u||!root)return;
    var bio=root.querySelector('#nextBio');if(bio&&bio.textContent!==(u.nextBio||'Расскажите о себе...'))bio.textContent=u.nextBio||'Расскажите о себе...';
    var details=root.querySelector('#nextDetails');var d=[['Имя',[u.first,u.last].filter(Boolean).join(' '),'user'],['Username',u.username?'@'+u.username:'Не установлен','badge'],['Город',u.city,'location'],['Тариф','Slim '+String(u.plan||'basic').replace(/^./,function(c){return c.toUpperCase();}),'crown'],['В системе с',u.createdAt?new Date(u.createdAt).toLocaleDateString('ru-RU'):'—','calendar']];
    var key=d.map(function(x){return x[1];}).join('|');if(details.dataset.key!==key){details.dataset.key=key;details.innerHTML=d.map(function(a){return row(a[0],a[1],a[2]);}).join('');}
    var gifts=(u.giftList&&u.giftList.length)||0, businesses=Array.isArray(u.businesses)?u.businesses.length:Object.keys(u.businesses||{}).length, realty=Array.isArray(u.properties)?u.properties.length:(Array.isArray(u.realty)?u.realty.length:Object.keys(u.realty||{}).length);
    var experience=gifts*20+businesses*30+realty*25+Math.min(500,((u.tx||[]).length||0)*2);var level=Math.floor(experience/100)+1,rem=experience%100;
    root.querySelector('#nextLevel').textContent=level+' LVL';root.querySelector('#nextMeter').style.width=rem+'%';root.querySelector('#nextProgress').textContent=experience+' XP · '+(100-rem)+' XP до следующего уровня. Уровень декоративный и не влияет на баланс.';
    var badges=[['shield','Участник SlimBANK'],['wallet','Владелец карты']];if(gifts)badges.push(['gift','Коллекционер']);if(businesses)badges.push(['chart','Предприниматель']);if(u.verified)badges.push(['badge','Верифицирован']);if((u.tx||[]).length>=50)badges.push(['spark','Активный клиент']);
    var bs=root.querySelector('#nextBadges');var bskey=badges.map(function(x){return x[1];}).join('|');if(bs.dataset.key!==bskey){bs.dataset.key=bskey;bs.innerHTML=badges.map(function(x){return '<span class="next-badge">'+icon(x[0])+safe(x[1])+'</span>';}).join('');}
    var tx=Array.isArray(u.tx)?u.tx.slice(-4).reverse():[];var activity=root.querySelector('#nextActivity');var tk=JSON.stringify(tx.map(function(t){return [t.title,t.ts,t.amount,t.kind,t.type];}));if(activity.dataset.key!==tk){activity.dataset.key=tk;activity.innerHTML=tx.length?tx.map(function(t){var out=t.kind==='out'||t.type==='out'||Number(t.amount)<0;var amount=Math.abs(Number(t.amount)||0);var dt=t.ts?new Date(t.ts):null;return '<div class="next-activity-row"><div class="next-activity-ico '+(out?'out':'')+'">'+icon(out?'arrowUp':'arrowDown')+'</div><div style="min-width:0"><div class="next-activity-name">'+safe(t.title||'Операция')+'</div><div class="next-activity-date">'+safe(dt&&!isNaN(dt)?dt.toLocaleString('ru-RU'):'Событие')+'</div></div><div class="next-activity-money" style="color:'+(out?'#ff9b9b':'#67dfab')+'">'+(out?'−':'+')+safe(cash(amount))+'</div></div>';}).join(''):'<div class="next-empty">Здесь появятся последние операции после первых действий со счётом.</div>';}
  }
  function editBio(){var u=user();if(!u)return;var overlay=document.createElement('div');overlay.className='next-modal-backdrop';overlay.innerHTML='<div class="next-modal" role="dialog" aria-modal="true" aria-labelledby="nextModalTitle"><h3 id="nextModalTitle">О себе</h3><p>Описание как в Telegram. До 180 символов; сохраняется в вашем игровом профиле.</p><textarea id="nextBioInput" maxlength="180" placeholder="Чем увлекаетесь? Что рассказать о себе?"></textarea><div class="next-modal-bottom"><span class="next-count" id="nextCount">0 / 180</span><div class="next-modal-btns"><button class="next-action" id="nextCancel" type="button">Отмена</button><button class="next-action" id="nextSave" type="button">Сохранить</button></div></div></div>';
    document.body.appendChild(overlay);var input=overlay.querySelector('#nextBioInput');input.value=u.nextBio||'';var cnt=overlay.querySelector('#nextCount');function update(){cnt.textContent=input.value.length+' / 180';}update();input.addEventListener('input',update);input.focus();function close(){document.removeEventListener('keydown',onKey);overlay.remove();}function onKey(e){if(e.key==='Escape')close();}document.addEventListener('keydown',onKey);overlay.addEventListener('mousedown',function(e){if(e.target===overlay)close();});overlay.querySelector('#nextCancel').onclick=close;overlay.querySelector('#nextSave').onclick=function(){u.nextBio=input.value.trim().slice(0,180);try{var map=JSON.parse(localStorage.getItem('slimbank_users_v3')||'{}');map[u.id]=u;localStorage.setItem('slimbank_users_v3',JSON.stringify(map));if(window.SlimServer&&window.SlimServer.syncNow)window.SlimServer.syncNow(true);}catch(e){notify('Не удалось сохранить описание');return;}close();paint();notify('Описание сохранено');};}
  function boot(){make();paint();document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-tab="profile"], [data-side="profile"]')){setTimeout(function(){make();paint();},90);}});setInterval(function(){var pane=document.querySelector('.tabpane[data-pane="profile"]');if(pane&&!pane.classList.contains('hidden')){make();paint();}},2400);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
  window.SlimNext={version:'23.0',refresh:paint};
})();

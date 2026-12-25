/* SlimBANK Ultra 27 — static UI enhancement, no framework/build required. */
(function () {
  'use strict';
  var ICON = {
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    edit:'<path d="m15 5 4 4M4 20l4-.8L20 7a2.1 2.1 0 0 0-3-3L5 16z"/>',
    camera:'<path d="M3 8a2 2 0 0 1 2-2h3l2-2h4l2 2h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/>',
    copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    share:'<circle cx="18" cy="5" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="19" r="2"/><path d="m8 11 8-5M8 13l8 5"/>',
    at:'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-5 8"/>',
    shield:'<path d="m12 2 9 4v6c0 5-4 9-9 10-5-1-9-5-9-10V6z"/><path d="m8 12 3 3 5-6"/>',
    city:'<path d="M3 21V7l7-4v18M10 10l11-3v14M2 21h20M6 9v1m0 4v1m8-2v1m4-2v1"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
    crown:'<path d="m2 8 5 5 5-8 5 8 5-5-2 12H4z"/><path d="M4 20h16"/>',
    gift:'<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M2 9h20M12 9c-7 0-7-6-4-6s4 6 4 6zm0 0c7 0 7-6 4-6s-4 6-4 6z"/>',
    chart:'<path d="M3 20h18M5 16l5-5 4 3 6-8"/>',
    wallet:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M3 10h18m-14-4V4h12"/>',
    arrowDown:'<path d="M12 3v17m-7-7 7 7 7-7"/>',
    arrowUp:'<path d="M12 21V4m-7 7 7-7 7 7"/>',
    spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
    info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7h.01"/>',
    globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c5 5 5 15 0 20M12 2c-5 5-5 15 0 20"/>',
    check:'<path d="m5 12 5 5 9-10"/>',
    close:'<path d="M5 5 19 19M19 5 5 19"/>',
    lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
  };
  function icon(name){return '<svg class="ul-icon" aria-hidden="true" viewBox="0 0 24 24">'+(ICON[name]||ICON.info)+'</svg>';}
  function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function el(s,root){return (root||document).querySelector(s);}
  function user(){try{return window.SLIM_HOOKS&&window.SLIM_HOOKS.user();}catch(e){return null;}}
  function server(){return window.SlimServer||null;}
  function fmt(n){return (Number(n)||0).toLocaleString('ru-RU',{maximumFractionDigits:0})+' ₽';}
  function toast(message){var t=document.createElement('div');t.className='ul-toast';t.textContent=message;document.body.appendChild(t);setTimeout(function(){t.remove();},3100);}
  function put(u){
    try{
      var all=JSON.parse(localStorage.getItem('slimbank_users_v3')||'{}');
      all[u.id]=u;
      localStorage.setItem('slimbank_users_v3',JSON.stringify(all));
      if(window.SLIM_HOOKS&&window.SLIM_HOOKS.reload)window.SLIM_HOOKS.reload(u);
      if(server()&&server().hasToken&&server().hasToken()&&server().syncNow)server().syncNow(true);
      paint();return true;
    }catch(e){toast('Не удалось сохранить. Возможно, хранилище заполнено.');return false;}
  }
  function copy(value){if(!value){toast('Сначала создайте @username');return;}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(value).then(function(){toast('Скопировано');},function(){fallback();});return;}
    fallback();
    function fallback(){var ta=document.createElement('textarea');ta.value=value;document.body.append(ta);ta.select();try{document.execCommand('copy');toast('Скопировано');}catch(e){toast('Скопируйте вручную: '+value);}ta.remove();}
  }
  function btn(label,ico,id,primary){return '<button type="button" class="ul-btn'+(primary?' next-action-primary':'')+'" id="'+id+'">'+icon(ico)+esc(label)+'</button>';}
  function openModal(title,description,content,onSave){
    var overlay=document.createElement('div');overlay.className='ul-backdrop';overlay.innerHTML='<section class="ul-modal" role="dialog" aria-modal="true" aria-labelledby="ulDialogTitle"><h3 id="ulDialogTitle">'+esc(title)+'</h3><p>'+esc(description)+'</p>'+content+'<div class="ul-hint" id="ulModalHint" aria-live="polite"></div><div class="ul-modal-actions">'+btn('Отмена','close','ulCancel')+btn('Сохранить','check','ulSave',true)+'</div></section>';
    document.body.appendChild(overlay);
    var prior=document.activeElement,focus=el('input,textarea',overlay)||el('#ulSave',overlay);if(focus)focus.focus();
    function close(){document.removeEventListener('keydown',key);overlay.remove();if(prior&&prior.focus)prior.focus();}
    function key(e){if(e.key==='Escape')close();if(e.key==='Tab'){var controls=Array.from(overlay.querySelectorAll('button,input,textarea,select')).filter(function(x){return !x.disabled;});if(!controls.length)return;var first=controls[0],last=controls[controls.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}
    document.addEventListener('keydown',key);overlay.addEventListener('click',function(e){if(e.target===overlay)close();});el('#ulCancel',overlay).onclick=close;
    function hint(msg,err){var h=el('#ulModalHint',overlay);h.textContent=msg;h.dataset.state=err?'error':'ok';}
    el('#ulSave',overlay).onclick=async function(){var b=this;b.disabled=true;try{var ok=await onSave(overlay,hint);if(ok!==false)close();}catch(e){hint(e&&e.message?e.message:'Ошибка сохранения',true);}finally{b.disabled=false;}};
    return overlay;
  }
  function initials(u){return [u.first,u.last].filter(Boolean).map(function(x){return x[0];}).join('').toUpperCase()||'SB';}
  function ensure(){
    var p=el('.tabpane[data-pane="profile"] .pr-panel');if(!p||el('#ulProfile'))return;
    var cover=el('.pr-cover',p),head=el('.pr-head',p),av=el('#prAvatar',p);
    if(cover){var actions=document.createElement('div');actions.className='ul-cover-actions';actions.innerHTML=btn('Обложка','camera','ulBannerBtn');cover.appendChild(actions);el('#ulBannerBtn',actions).onclick=function(){upload('banner');};}
    if(av){var wrap=document.createElement('div');wrap.className='ul-avatar-wrap';av.parentNode.insertBefore(wrap,av);wrap.appendChild(av);var edit=document.createElement('button');edit.className='ul-edit-avatar';edit.type='button';edit.setAttribute('aria-label','Изменить аватар');edit.innerHTML=icon('camera');wrap.appendChild(edit);edit.onclick=function(){upload('avatar');};}
    var panel=document.createElement('div');panel.className='ul-profile';panel.id='ulProfile';panel.innerHTML='\
      <section class="ul-hero"><div><div class="ul-kicker">'+icon('spark')+' SLIMBANK / IDENTITY</div><h3 id="ulFullName">Ваш профиль</h3><p id="ulHandle">Добавьте юзернейм, чтобы вас было удобно найти</p></div><div class="ul-btns">'+btn('Изменить @username','at','ulUsername')+btn('Поделиться','share','ulShare')+'</div></section>\
      <section class="ul-box"><div class="ul-bio-toolbar"><h4>'+icon('user')+' О себе</h4><button type="button" class="ul-editbutton" id="ulEditBio">Изменить</button></div><div class="ul-bio" id="ulBio"></div></section>\
      <section class="ul-box"><h4>'+icon('info')+' Информация</h4><div id="ulDetails"></div>'+btn('Скопировать username','copy','ulCopy')+'</section>\
      <section class="ul-box"><h4>'+icon('crown')+' Достижения <span class="ul-chip" id="ulLevel">1 LVL</span></h4><div class="ul-muted" id="ulXP"></div><div class="ul-progress"><i id="ulBar" style="width:0%"></i></div><div class="ul-badges" id="ulBadges"></div></section>\
      <section class="ul-box"><h4>'+icon('chart')+' Последняя активность</h4><div class="ul-muted">Операции игрового счёта</div><div id="ulActivity"></div></section>';
    var stats=el('.pr-stats',p);if(stats)stats.insertAdjacentElement('afterend',panel);else p.appendChild(panel);
    el('#ulEditBio').onclick=editBio;el('#ulUsername').onclick=editUsername;el('#ulCopy').onclick=function(){var u=user();copy(u&&u.username?'@'+u.username:'');};
    el('#ulShare').onclick=function(){var u=user();if(!u)return;var display=[u.first,u.last].filter(Boolean).join(' ')+(u.username?' (@'+u.username+')':'');if(navigator.share){navigator.share({title:'SlimBANK',text:'Профиль SlimBANK: '+display}).catch(function(){});}else copy(display);};
  }
  function editBio(){var u=user();if(!u)return;var m=openModal('Описание профиля','До 180 символов. Сохраняется в вашем игровом профиле.', '<label class="ul-field" for="ulBioInput">О себе</label><textarea class="ul-input ul-textarea" id="ulBioInput" maxlength="180" placeholder="Расскажите о себе..."></textarea><div class="ul-muted" id="ulBioCount"></div>',function(overlay){u.nextBio=el('#ulBioInput',overlay).value.trim().slice(0,180);return put(u);});var box=el('#ulBioInput',m);box.value=u.nextBio||'';var upd=function(){el('#ulBioCount',m).textContent=box.value.length+' / 180';};box.addEventListener('input',upd);upd();}
  function editUsername(){var u=user();if(!u)return;var m=openModal('Ваш юзернейм','Уникальное имя: 4–20 латинских букв, цифр или _. Регистр не учитывается.', '<label class="ul-field" for="ulNameInput">Юзернейм</label><input id="ulNameInput" class="ul-input" maxlength="20" autocomplete="off" spellcheck="false" placeholder="your_username"><div class="ul-muted" style="margin-top:8px">Имя проверяется на сервере Supabase</div>',async function(overlay,hint){
      var value=el('#ulNameInput',overlay).value.replace(/^@/,'').trim();if(!/^[A-Za-z0-9_]{4,20}$/.test(value)){hint('Только 4–20 латинских букв, цифр и _.',true);return false;}
      var srv=server();if(srv&&srv.hasToken&&srv.hasToken()&&srv.claimUsername){hint('Закрепляем на сервере...');var r=await srv.claimUsername(value);if(!r||!r.ok){hint(r&&r.error==='taken'?'Имя уже занято':r&&r.error==='no_session'?'Войдите в аккаунт заново':'Сервер отклонил имя. Повторите попытку.',true);return false;}}
      else if(srv&&srv.client){hint('Нет серверной сессии. Войдите в аккаунт заново.',true);return false;}
      else{var map=JSON.parse(localStorage.getItem('slimbank_users_v3')||'{}');for(var key in map){if(key!==String(u.id)&&String(map[key].username||'').toLowerCase()===value.toLowerCase()){hint('Имя уже используется в этом браузере',true);return false;}}}
      u.username=value;if(!put(u))return false;toast('Имя @'+value+' сохранено');return true;
    });
    var input=el('#ulNameInput',m);input.value=u.username||'';
    var tick=0;input.addEventListener('input',function(){var value=input.value.replace(/^@/,'').trim(),hint=el('#ulModalHint',m),srv=server();clearTimeout(tick);if(!/^[A-Za-z0-9_]{4,20}$/.test(value)){hint.textContent='Допустимо 4–20 символов';hint.dataset.state='';return;}
      if(String(u.username||'').toLowerCase()===value.toLowerCase()){hint.textContent='Это ваше текущее имя';hint.dataset.state='ok';return;}
      if(!srv||!srv.hasToken||!srv.hasToken()||!srv.usernameFree){hint.textContent='Проверка доступна после входа на сервер';hint.dataset.state='';return;}
      tick=setTimeout(function(){srv.usernameFree(value).then(function(free){if(el('#ulNameInput',m)&&el('#ulNameInput',m).value.trim()===value){hint.textContent=free===true?'Имя свободно':free===false?'Имя занято':'Нет ответа сервера';hint.dataset.state=free===true?'ok':free===false?'error':'';}}).catch(function(){hint.textContent='Проверка недоступна';});},350);
    });
  }
  function imageData(file,kind){return new Promise(function(resolve,reject){
    if(!/^image\/(png|jpeg|webp|gif)$/i.test(file.type)){reject(Error('Выберите PNG, JPG, WEBP или GIF'));return;}
    if(file.size>8*1024*1024){reject(Error('Файл должен быть меньше 8 МБ'));return;}
    var url=URL.createObjectURL(file),img=new Image();img.onload=function(){URL.revokeObjectURL(url);
      var w=kind==='avatar'?320:1200,h=kind==='avatar'?320:420,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;var ctx=canvas.getContext('2d');if(!ctx){reject(Error('Canvas недоступен'));return;}
      var scale=Math.max(w/img.width,h/img.height),iw=img.width*scale,ih=img.height*scale;ctx.drawImage(img,(w-iw)/2,(h-ih)/2,iw,ih);
      var result=canvas.toDataURL('image/jpeg',.78);if(result.length>700000){reject(Error('Изображение слишком большое после сжатия'));return;}resolve(result);
    };img.onerror=function(){URL.revokeObjectURL(url);reject(Error('Не удалось прочитать изображение'));};img.src=url;
  });}
  function upload(kind){var u=user();if(!u)return;var input=document.createElement('input');input.type='file';input.accept='image/png,image/jpeg,image/webp,image/gif';input.style.display='none';document.body.appendChild(input);input.onchange=async function(){var file=input.files&&input.files[0];if(!file){input.remove();return;}try{var data=await imageData(file,kind);u[kind]=data;if(put(u))toast(kind==='avatar'?'Аватар сохранён':'Обложка сохранена');}catch(e){toast(e.message||'Ошибка загрузки');}finally{input.remove();}};input.click();setTimeout(function(){if(!input.files||!input.files.length)input.remove();},60000);}
  function detail(name,value,type){return '<div class="ul-detail"><div class="ul-detail-icon">'+icon(type)+'</div><div><span>'+esc(name)+'</span><strong>'+esc(value||'Не указано')+'</strong></div></div>';}
  function paint(){var u=user(),root=el('#ulProfile');if(!root||!u)return;
    var full=[u.first,u.last].filter(Boolean).join(' ')||'Клиент SlimBANK';el('#ulFullName',root).textContent=full;el('#ulHandle',root).textContent=u.username?'@'+u.username:'Юзернейм не установлен';el('#ulBio',root).textContent=u.nextBio||'Здесь может быть короткая история о вас. Добавьте описание профиля.';
    var signup=u.createdAt||u.created||u.created_at;var when=signup?new Date(signup):null;
    var details=[['Имя',full,'user'],['Username',u.username?'@'+u.username:'Не установлен','at'],['Город',u.city||'—','city'],['Тариф','Slim '+String(u.plan||'basic').replace(/^./,function(c){return c.toUpperCase();}),'crown'],['Клиент с',when&&!isNaN(when)?when.toLocaleDateString('ru-RU'):'—','calendar']];
    var key=JSON.stringify(details.map(function(x){return x[1];})),d=el('#ulDetails',root);if(d.dataset.key!==key){d.dataset.key=key;d.innerHTML=details.map(function(x){return detail.apply(null,x);}).join('');}
    var gifts=Array.isArray(u.giftList)?u.giftList.length:0,biz=Array.isArray(u.businesses)?u.businesses.length:Object.keys(u.businesses||{}).length,estate=Array.isArray(u.properties)?u.properties.length:Array.isArray(u.realty)?u.realty.length:Object.keys(u.realty||{}).length;
    var count=Array.isArray(u.tx)?u.tx.length:0,xp=Math.max(0,gifts*20+biz*30+estate*25+Math.min(count*2,500)),level=1+Math.floor(xp/100);el('#ulLevel').textContent=level+' LVL';el('#ulXP').textContent=xp+' XP · '+(100-xp%100)+' XP до следующего уровня · декоративная система';el('#ulBar').style.width=xp%100+'%';
    var badges=[['shield','Участник'],['wallet','Карта']];if(gifts)badges.push(['gift','Коллекционер']);if(biz)badges.push(['chart','Предприниматель']);if(count>=50)badges.push(['spark','Активный']);var bs=el('#ulBadges',root),bk=JSON.stringify(badges);if(bs.dataset.key!==bk){bs.dataset.key=bk;bs.innerHTML=badges.map(function(x){return '<span class="ul-badge">'+icon(x[0])+esc(x[1])+'</span>';}).join('');}
    var tx=Array.isArray(u.tx)?u.tx.slice(-4).reverse():[],act=el('#ulActivity',root),tk=JSON.stringify(tx);if(act.dataset.key!==tk){act.dataset.key=tk;act.innerHTML=tx.length?tx.map(function(t){var out=t.type==='out'||t.kind==='out'||Number(t.amount)<0;return '<div class="ul-activityrow"><div class="ul-detail-icon">'+icon(out?'arrowUp':'arrowDown')+'</div><div><b>'+esc(t.title||'Операция')+'</b><div class="ul-muted">'+esc(t.ts?new Date(t.ts).toLocaleString('ru-RU'):'Игровая операция')+'</div></div><strong class="ul-amount" style="color:'+(out?'#ff8b96':'#66ddb1')+'">'+(out?'−':'+')+esc(fmt(Math.abs(Number(t.amount)||0)))+'</strong></div>';}).join(''):'<p class="ul-muted" style="margin-top:12px">Пока нет операций</p>';}
    var cover=el('.tabpane[data-pane="profile"] .pr-cover');
    if(cover&&u.banner&&/^data:image\/(jpeg|png|webp);base64,/.test(u.banner)){
      if(cover.dataset.ulCover!==String(u.banner.length)){
        cover.style.setProperty('background-image','linear-gradient(0deg,rgba(5,15,37,.28),transparent),url("'+u.banner+'")','important');
        cover.style.setProperty('background-size','cover','important');
        cover.style.setProperty('background-position','center','important');
        cover.dataset.ulCover=String(u.banner.length);
      }
    }
    var av=el('#prAvatar');if(av&&u.avatar&&/^data:image\/(jpeg|png|webp);base64,/.test(u.avatar)){var img=el('img',av);if(!img){av.textContent='';img=document.createElement('img');img.alt='Аватар профиля';av.appendChild(img);}if(img.src!==u.avatar)img.src=u.avatar;}
    var nav=el('#navAvatar');if(nav&&u.avatar&&/^data:image\/(jpeg|png|webp);base64,/.test(u.avatar)){var nimg=el('img',nav);if(!nimg){nav.textContent='';nimg=document.createElement('img');nimg.alt='';nimg.style.cssText='width:100%;height:100%;object-fit:cover;border-radius:50%';nav.appendChild(nimg);}if(nimg.src!==u.avatar)nimg.src=u.avatar;}
  }
  /* Registration: reject weak NEW passwords without changing passwords for existing accounts. */
  function authGuard(){var form=el('#regForm');if(!form||form.dataset.ulGuard)return;form.dataset.ulGuard='1';
    form.addEventListener('submit',function(ev){var p=el('#pass'),p2=el('#pass2');if(!p||!p2)return;var next=el('#nextBtn');if(!next)return;
      var active=el('#regForm .step[data-pane="2"]');if(!active||active.classList.contains('hidden'))return;
      if(p.value.length<8){ev.preventDefault();ev.stopImmediatePropagation();toast('Пароль должен содержать минимум 8 символов');p.focus();return;}
      if(p.value!==p2.value){ev.preventDefault();ev.stopImmediatePropagation();toast('Пароли не совпадают');p2.focus();}
    },true);
    var password=el('#pass');if(password)password.autocomplete='new-password';var login=el('#loginPass');if(login)login.autocomplete='current-password';
    var lid=el('#loginId');if(lid)lid.autocomplete='username';
  }
  /* Avoid polling hidden profile: update once when navigation/user data changes. */
  var observer;
  function boot(){ensure();paint();authGuard();
    document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-tab="profile"],[data-side="profile"]'))setTimeout(function(){ensure();paint();},90);});
    var profile=el('.tabpane[data-pane="profile"]');if(profile&&window.MutationObserver){var queued=false;observer=new MutationObserver(function(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;ensure();paint();});});observer.observe(profile,{attributes:true,attributeFilter:['class']});}
    window.addEventListener('storage',function(e){if(e.key==='slimbank_users_v3')paint();});
    window.SlimUltra={version:'27.0',refresh:paint,openUsername:editUsername,openBio:editBio};
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

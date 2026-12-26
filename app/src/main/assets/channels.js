(function(){
  'use strict';
if(window.__tvPlusChannels)return
window.__tvPlusChannels=true
let active=false
function television(){
 if(active)return
 active=true
 const C=Lampa.Controller,host=document.createElement('div')
 host.style.cssText='position:fixed;inset:0;z-index:2147483640;background:#101114;overflow:hidden'
 const root=host.attachShadow({mode:'open'})
 root.innerHTML="<style>*{box-sizing:border-box}:host{margin:0;background:#08090b;color:white;overflow:hidden;font:23px Arial,sans-serif}\nmain{width:1600px;height:900px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) scale(var(--s));background:radial-gradient(ellipse at 86% 20%,#242c32,transparent 58%),#141518;padding:0 56px}\nheader,footer,.cat,.row,.line,.badge,.schedule{display:flex;align-items:center}header{height:94px;gap:21px;font-size:28px}svg{width:27px;height:27px;flex:none}small{font-size:20px;color:#ccc;margin-left:auto}\nsection{display:grid;grid-template-columns:258px 443px 1fr;gap:34px}\n.label{font-size:19px;color:#a8abb3;padding:0 14px;height:40px}\n.cat,.row{height:70px;margin-bottom:6px;border-radius:12px;gap:15px;cursor:pointer;padding:0 15px}\n.cat{color:#c6c8cf}.selected{background:#ffffff16;color:white}.row{background:#ffffff0b}\n.row:hover,.cat:hover,.screen:hover{outline:2px solid #ffffff80}\n.focus{background:#fff;color:#16171a}.num{width:24px;text-align:right;font-size:19px;opacity:.65}.logo{width:54px;height:44px;border-radius:9px;display:grid;place-items:center;font:bold 16px Arial;letter-spacing:-1px;color:white}\n.names{flex:1;min-width:0}.names div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:18px;margin-top:3px;opacity:.68}\n.star{font-size:21px;opacity:.84}.screen{position:relative;cursor:pointer;height:404px;border-radius:18px;overflow:hidden;display:grid;place-items:center;background:radial-gradient(ellipse at top,var(--tint),#111318)}\n.badge{position:absolute;left:20px;top:19px;gap:9px;border-radius:7px;background:#111b;padding:8px 13px;font-size:17px;font-weight:bold}.badge:before{content:'';width:10px;height:10px;border-radius:50%;background:#ff5956}\n.line{gap:16px;margin:20px 0;color:#cbced4;font-size:20px}.bar{height:5px;border-radius:8px;background:linear-gradient(to right,#fff 60%,#ffffff30 60%);flex:1}\nh1{font-size:38px;letter-spacing:-.7px;margin:24px 0 0}p{font-size:22px;line-height:1.42;color:#c5c7ce;margin:18px 0 24px}.schedule{gap:25px;border-top:1px solid #ffffff1a;height:54px;font-size:22px}.schedule span{color:#a7aab2}\nfooter{position:absolute;bottom:29px;left:56px;right:56px;gap:32px;color:#c2c4cb;font-size:19px}footer span{cursor:pointer}footer span:last-child{margin-left:auto}kbd{font:bold 16px Arial;border:1px solid #aaa;color:white;border-radius:6px;padding:4px 8px;margin-right:6px}\n.full .screen{position:absolute;inset:0;height:100%;z-index:5;border-radius:0}\narticle{padding-top:404px}#scene{position:absolute;top:94px;right:56px;width:719px}\n#scene[hidden]{display:none}\n.full #scene{inset:0;width:100%;height:100%;border-radius:0;cursor:none;outline:0}\n.full #ui,.full .badge,.full .mute{display:none}\n.mute{position:absolute;right:20px;bottom:18px;background:#111b;padding:10px;border-radius:50%;display:flex}\n.badge{font-variant-numeric:tabular-nums}\n#info{position:absolute;left:55px;bottom:55px;background:#111d;padding:16px 25px;border-radius:12px;font-size:34px;opacity:0;transition:opacity .2s}\n.full #info.on{opacity:1}\n:host,main,.screen{background:transparent}\nmain{overflow:hidden}\nmain:not(.full):before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 86% 20%,#242c32,transparent 58%),#141518;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,0 0,825px 94px,825px 498px,1544px 498px,1544px 94px,825px 94px,0 0)}\n.row.selected{background:#ffffff1a}\n.names,.cat{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.names{font-size:22px}\n.logo{flex:none}\n#scene{background:transparent}\n#state{max-width:90%;text-align:center;line-height:1.55;white-space:pre-line;font-size:23px;padding:20px}\n#scene.busy{background:radial-gradient(ellipse at top,#273445,#101217)}\n#scene.busy .badge{display:none}\n#scene.busy #state:before{display:block;content:'';margin:0 auto 20px;width:32px;height:32px;border-radius:50%;border:3px solid #ffffff27;border-top-color:white;animation:rotate 1s linear infinite}\n#scene.failed #state:before,#scene.idle #state:before{display:none}\n@keyframes rotate{to{transform:rotate(360deg)}}\nfooter span:last-child{margin-left:auto}\n.star{color:#eaba52}\n.row.focus .star{color:#9e6100}\n#info{max-width:1400px}\nfooter{gap:26px}\n\nmain.full{position:fixed;top:0;left:0;transform:none;width:100vw;height:100vh;padding:0;background:#000}main.full #scene{border-radius:0;overflow:visible}main.full #info{font-size:2.1vw;left:3.5vw;bottom:6vh}main:before{display:none}main{background:radial-gradient(ellipse at 86% 20%,#242c32,transparent 58%),#141518}\n#scene{background:#000} #scene video{width:100%;height:100%;object-fit:contain;position:absolute;inset:0}\n#scene.busy video{opacity:0}\n#scene.busy #state{position:relative}\n#scene:not(.busy) #state{display:none}\n:host{font:23px Arial,sans-serif;color:white;text-align:left;letter-spacing:normal}\n</style><main><div id=\"ui\"></div><div class=\"screen\" id=\"scene\"><div class=\"badge\">Прямой эфир</div><div class=\"mute\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"white\" stroke-width=\"2\"><path d=\"M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6\"/></svg></div><div id=\"state\"></div><div id=\"info\"></div></div></main>"
 document.body.appendChild(host)
 let closed=false,timer,instance=null,media=null,token=0,abort=new AbortController()
 const report=msg=>console.log('AceTV',msg)
 const storage=localStorage
 let session=null,progressTimer,stallTimer
 const base='http://127.0.0.1:6878/ace/'
 function release(s){
   if(s&&s.command_url&&s.command_url.startsWith(base+'cmd/'))
     fetch(s.command_url+'?method=stop',{cache:'no-store',keepalive:true}).catch(()=>{})
 }
 let engine=storage.getItem('tvPlus.engine')||'vlc'
 if(!['vlc','exo','web'].includes(engine))engine='vlc'
 let hz=storage.getItem('tvPlus.hz')==='1', attached=false
 const defaultPreview=LampaTV.lowMemory()===true?0:350
 const delays=[100,350,700,1500,0]
 const savedDelay=storage.getItem('tvPlus.delay')
 const legacy=storage.getItem('tvPlus.preview')
 let preview=savedDelay!=null&&delays.includes(Number(savedDelay))?Number(savedDelay):
   legacy==='0'?0:legacy==='1'?350:defaultPreview
 window.tvWebReport=()=>{
   if(!media)return 'Нет активного видео'
   const v=media, q=v.getVideoPlaybackQuality?v.getVideoPlaybackQuality():null
   const level=instance&&instance.levels&&instance.levels[instance.currentLevel]
   let seconds=0
   for(let i=0;i<v.buffered.length;i++){
     if(v.buffered.start(i)<=v.currentTime&&v.currentTime<=v.buffered.end(i))
       seconds=v.buffered.end(i)-v.currentTime
   }
   return ['WebView · HLS',v.videoWidth?v.videoWidth+' × '+v.videoHeight:'Загрузка…',
     'Частота видео · '+(level&&level.frameRate?level.frameRate+' кадр/с':'нет данных'),
     'Декодер · нет данных',
     'Пропущено кадров · '+(q?q.droppedVideoFrames:'нет данных'),
     'Запас видео · '+seconds.toFixed(1)+' с'].join('\n')
 }
 const caches=[400,900,1800,3000,6000,9000]
 let cacheMs=Number(storage.getItem('tvPlus.cache'))
 if(!caches.includes(cacheMs))cacheMs=900
 function options(first=false){LampaTV.settings(first,engine,hz,preview,cacheMs)}
 function place(){
   if(!attached||closed||!chosen)return
   const r=scene.getBoundingClientRect()
   const clamp=x=>Math.min(1,Math.max(0,x))
   const name=engine==='vlc'?'libVLC':'ExoPlayer'
   LampaTV.layout(clamp(r.left/innerWidth),clamp(r.top/innerHeight),
     clamp(r.width/innerWidth),clamp(r.height/innerHeight),full,hz,
     (full?chosen.num+'  '+chosen.name+'    ':'')+name+(full?'    → Плеер':''))
 }
 window.tvStatus=(ticket,value)=>{
   if(ticket!==token||closed||!attached)return
   clearTimeout(timer)
   if(value==='failed'){stop();state(playing,'failed')}
   else state(playing,'live')
 }
 window.tvOption=async(command,value)=>{
   if(closed)return
   if(command==='playlist'){
     try{
       const u=new URL(value)
       if(u.protocol!=='https:')return
       const res=await fetch(u.href,{credentials:'omit',cache:'no-store',signal:abort.signal})
       if(!res.ok)throw Error()
       const s=await res.text()
       if(closed||!parse(s).length)throw Error()
       storage.setItem('aceTV.gist',u.href)
       storage.setItem('aceTV.m3u',s)
       full=false;left=false;start(s,storage.getItem('aceTV.prefs'),false)
     }catch(e){
       if(!closed)Lampa.Noty.show('Проверьте адрес и формат плейлиста AceServe')
     }
   }else if(command==='engine'&&['vlc','exo','web'].includes(value)){
     engine=value;storage.setItem('tvPlus.engine',engine)
     if(chosen)tune(chosen)
   }else if(command==='preview'){
     if(!delays.includes(Number(value)))return
     preview=Number(value)
     storage.setItem('tvPlus.delay',String(preview))
     if(!full)render()
   }else if(command==='cache'&&caches.includes(Number(value))){
     if(cacheMs===Number(value))return
     cacheMs=Number(value)
     storage.setItem('tvPlus.cache',String(cacheMs))
     if(engine==='vlc'&&chosen)tune(chosen)
   }else if(command==='reset'){
     engine='vlc';hz=false;preview=defaultPreview;cacheMs=900
     for(const name of ['engine','hz','preview','delay','cache'])storage.removeItem('tvPlus.'+name)
     if(chosen)tune(chosen)
   }else if(command==='refresh'){
     hz=!hz;storage.setItem('tvPlus.hz',hz?'1':'0');place()
   }else if(command==='external'&&chosen)key('external')
 }
 window.addEventListener('resize',place)
 function stop(){
   if(attached){attached=false;LampaTV.close()}
   ++token
   clearTimeout(timer);clearTimeout(stallTimer);clearInterval(progressTimer)
   if(media){media.onplaying=media.onerror=media.onended=media.onwaiting=null;media.muted=true;media.pause()}
   if(instance){try{instance.destroy()}catch(e){}instance=null}
   if(media){media.removeAttribute('src');media.load();media.remove();media=null}
   release(session);session=null
 }
 async function connect(id,retry=false){
   // Keep the requested display mode during native channel changes.
   if(id&&!closed&&engine!=='web'&&attached)attached=false
   stop()
   if(!id||closed||document.hidden)return
   if(engine!=='web'){
     attached=true
     const ticket=token
     LampaTV.play(id,engine,ticket,cacheMs)
     place()
     timer=setTimeout(()=>window.tvStatus(ticket,'failed'),35000)
     return
   }
   const gen=token,v=media=document.createElement('video'),since=performance.now()
   v.setAttribute('playsinline','')
   v.defaultMuted=true;v.muted=!full;v.autoplay=true
   scene.insertBefore(v,scene.firstChild)
   let started=false,recovered=false,native=false,polling=false
   function fail(code){
     if(gen!==token)return
     report('error '+code)
     if(!native&&session){
       native=true
       clearTimeout(timer);clearTimeout(stallTimer)
       if(instance){instance.destroy();instance=null}
       state(id,'loading')
       timer=setTimeout(()=>fail('timeout'),34000)
       v.src=session.playback_url
       play()
       return
     }
     stop();state(id,'failed')
   }
   function play(){
     const p=v.play()
     if(p)p.catch(e=>{if(gen===token&&e.name!=='AbortError'&&e.name!=='NotSupportedError')fail(e.name)})
   }
   function waiting(){
     clearTimeout(stallTimer)
     stallTimer=setTimeout(()=>{
       if(gen!==token||!v.paused&&v.readyState>=3)return
       if(!retry){state(id,'loading');connect(id,true)}
       else fail('stalled')
     },14000)
   }
   v.onwaiting=()=>{if(started)waiting()}
   v.onplaying=()=>{
     if(gen!==token)return
     clearTimeout(timer);clearTimeout(stallTimer);clearInterval(progressTimer)
     state(id,'live')
     if(!started)report('play '+Math.round(performance.now()-since)+' '+v.videoWidth+'x'+v.videoHeight+' native='+native)
     started=true
   }
   v.onerror=()=>{if(!instance)fail('media')}
   v.onended=()=>fail('end')
   timer=setTimeout(()=>{if(gen===token){stop();state(id,'failed')}},44000)
   try{
     const pid=String(Date.now()%1000000000)
     const r=await fetch(base+'manifest.m3u8?format=json&pid='+pid+'&live_buffer=3&transcode_audio=1&id='+id,{cache:'no-store'})
     const s=(await r.json()).response
     if(!s||!s.playback_url.startsWith(base+'m/'))throw Error('session')
     if(gen!==token){release(s);return}
     session=s
     if(s.stat_url&&s.stat_url.startsWith(base+'stat/')){
       progressTimer=setInterval(async()=>{
         if(polling||started)return
         polling=true
         try{
           const st=(await (await fetch(s.stat_url,{cache:'no-store'})).json()).response
           if(gen===token&&!started&&st){
             const elapsed=Math.floor((performance.now()-since)/1000)
             let msg=st.status==='dl'?'Подготовка видео':st.status==='prebuf'?'Буферизация '+(Number(st.progress)||0)+'%':'Поиск источников'
             scene.querySelector('#state').textContent=msg+' · '+elapsed+' с'
           }
         }catch(e){}finally{polling=false}
       },1500)
     }
     if(!window.Hls||!Hls.isSupported())return fail('native')
     const h=instance=new Hls({
       startPosition:0,initialLiveManifestSize:1,startFragPrefetch:true,enableWorker:true,
       liveSyncDurationCount:2,maxBufferLength:15,backBufferLength:6,
       manifestLoadingTimeOut:20000,fragLoadingTimeOut:16000,
       manifestLoadingMaxRetry:1,fragLoadingMaxRetry:2
     })
     h.on(Hls.Events.ERROR,(_,d)=>{
       if(gen!==token||h!==instance||!d.fatal)return
       if(d.type===Hls.ErrorTypes.MEDIA_ERROR&&!recovered){recovered=true;h.recoverMediaError();play();return}
       fail(d.details)
     })
     h.attachMedia(v);h.loadSource(s.playback_url);play()
   }catch(e){fail(e.name)}
 }
 function close(){
   if(closed)return
   closed=true;active=false;stop();abort.abort()
   clearTimeout(pending);clearTimeout(hide);clearInterval(clock);clearInterval(keepAwake)
   window.removeEventListener('resize',resize)
   window.removeEventListener('keydown',capture,true)
   window.removeEventListener('keyup',capture,true)
   document.removeEventListener('visibilitychange',visibility)
   window.removeEventListener('resize',place)
   delete window.tvWebReport
   delete window.tvStatus
   delete window.tvOption
   host.remove()
   C.toggle('menu')
 }
 function visibility(){
   if(document.hidden){clearTimeout(pending);stop()}
   else if(!closed&&chosen)tune(chosen)
 }
 function capture(e){
   const k=({ChannelUp:'plus',ChannelDown:'minus',PageUp:'plus',PageDown:'minus',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'ok',Backspace:'back',Escape:'back',BrowserBack:'back'})[e.key]||
     ({13:'ok',23:'ok',37:'left',38:'up',39:'right',40:'down',427:'plus',428:'minus',33:'plus',34:'minus',8:'back',27:'back',461:'back',10009:'back'})[e.keyCode]
   if(!k)return
   e.preventDefault();e.stopImmediatePropagation()
   if(e.type==='keydown'&&(!e.repeat||(!full&&['up','down'].includes(k))))key(k)
 }
 const bridge={
   save(s){try{storage.setItem('aceTV.prefs',s)}catch(e){}},
   close,
   tune(id){connect(id,false)},
   expand(f){
     if(attached)place()
     if(media&&media.muted===f){media.muted=!f;report('full='+f+' time='+media.currentTime.toFixed(1))}
   },
   async ready(){
     const url=storage.getItem('aceTV.gist')
     const cache=storage.getItem('aceTV.m3u')
     const prefs=storage.getItem('aceTV.prefs')
     if(cache)start(cache,prefs,false)
     if(!url&&!cache){
       state(null,'idle')
       scene.querySelector('#state').textContent='OK — указать адрес плейлиста'
       options(true)
       return
     }
     const deadline=setTimeout(()=>abort.abort(),9000)
     try{
       if(!url)throw Error('missing playlist')
       const r=await fetch(url,{cache:'no-store',signal:abort.signal,credentials:'omit'})
       if(!r.ok)throw Error('playlist')
       const s=await r.text()
       if(closed||!parse(s).length)throw Error('empty')
       if(!cache)start(s,prefs,false)
       else if(s.trim()!==cache.trim()){
         const updated=parse(s)
         if(updated.length&&(!chosen||updated.some(a=>a.id===chosen.id))){
           const prev=chosen,groupName=groups[group],pos=groups[cursor]
           all=updated;groups=['Все каналы','Избранное',...new Set(all.map(d=>d.group))]
           group=Math.max(0,groups.indexOf(groupName));cursor=Math.max(0,groups.indexOf(pos))
           if(prev&&!list().some(d=>d.id===prev.id))group=cursor=0
           row=prev?Math.max(0,list().findIndex(d=>d.id===prev.id)):0
           render()
         }
       }
       storage.setItem('aceTV.m3u',s)
       report('playlist '+parse(s).length)
     }catch(e){
       if(!closed){
         if(!cache){state(null,'idle');scene.querySelector('#state').textContent='OK — указать адрес плейлиста · Назад — в меню'}
         else {offline=true;render()}
       }
     }finally{clearTimeout(deadline)}
   }
 }

const main=root.querySelector('main'),resize=()=>host.style.setProperty('--s',Math.min(innerWidth/1600,innerHeight/900));window.addEventListener('resize',resize);resize()
const paths=['M3 4h18v13H3z M8 21h8','M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z','M3 6h18v15H3z M8 2l4 4 4-4 M7 11h10 M7 16h6','M3 4h18v16H3z M3 9h18M3 15h18M8 4v16M16 4v16','M5 4v16M19 4v16M2 8v8M22 8v8M5 12h14','M3 20l7-15 5 10 3-6 5 11z M7 12l3 2 3-2','M2 5h20M2 12h20M2 19h20']
const icon=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
const scene=root.querySelector('#scene'), info=root.querySelector('#info'), ui=root.querySelector('#ui')

const labels={RU:'Россия',IT:'Италия',DE:'Германия',PL:'Польша',NL:'Нидерланды','CZ/SK':'Чехия и Словакия',TR:'Турция',PT:'Португалия',ES:'Испания',Balkans:'Балканы',UK:'Великобритания'}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
let all=[], groups=[], fav=new Set(), group=0, cursor=0, row=0, left=false, full=false
let pending,hide,chosen=null,playing=null,status='idle',offline=false,lang='ru-RU'
function parse(s){
  let name='',items=[],seen=new Set()
  for(let line of s.split(/\r?\n/)){
    line=line.trim()
    if(line.startsWith('#EXTINF:')) name=line.slice(line.indexOf(',')+1).trim()
    if(!line || line.startsWith('#'))continue
    let m=line.match(/^http:\/\/127\.0\.0\.1:6878\/ace\/getstream\?id=([0-9a-f]{40})$/i)
    if(m && name && !seen.has(m[1])){
      seen.add(m[1])
      let tag=(name.match(/\[([^\]]+)\]$/)||[])[1]
      let title=name.replace(/\s*\[[^\]]+\]$/,'').trim()
      let g=labels[tag]||tag||'Другие'
      let logo=title.replace(/ HD$| 1080$/,'').split(' ')[0].slice(0,5).toUpperCase()
      let color=['#c83c34','#2f58b1','#6641a9','#16787e','#255389','#a23f71'][title.charCodeAt(0)%6]
      if(title.startsWith('Матч'))color='#db4529'
      items.push({id:m[1],name:title,group:g,num:items.length+1,logo,color})
    }
    name=''
  }
  return items
}
function list(){return group===0?all:all.filter(d=>group===1?fav.has(d.id):d.group===groups[group])}
function start(text,prefs,cached){
  all=parse(text);offline=cached
  let p=JSON.parse(prefs||'{}')
  fav=new Set(p.fav||[])
  groups=['Все каналы','Избранное',...new Set(all.map(d=>d.group))]
  group=cursor=Math.max(0,groups.indexOf(p.group))
  if(!list().length)group=cursor=0
  row=Math.max(0,list().findIndex(d=>d.id===p.last))
  render()
}
function save(){
  if(bridge)bridge.save(JSON.stringify({fav:[...fav],last:chosen&&chosen.id,group:groups[group]}))
}
function time(){
  let d=new Date(),date=d.toLocaleDateString(lang,{weekday:'long',day:'numeric',month:'long'})
  root.querySelector('small').textContent=date[0].toUpperCase()+date.slice(1)
  root.querySelector('header b').textContent=d.toLocaleTimeString(lang,{hour:'2-digit',minute:'2-digit'})
}
const clock=setInterval(()=>{if(ui.firstChild)time()},15000)
function state(id,value){
  if(id!==playing)return
  status=value
  scene.className='screen '+(value==='live'?'':'busy '+value)
  scene.querySelector('#state').textContent=({loading:'Подключение к эфиру…',failed:'Нет сигнала\nOK — повторить · ↑ ↓ — другой канал',idle:'Выберите канал',demo:'Предпросмотр интерфейса · без эфира'})[value]||''
}
function tune(d){
  clearTimeout(pending)
  if(d&&!full&&!preview){
    stop()
    playing=null
    state(null,'idle')
    scene.querySelector('#state').textContent='Предпросмотр выключен · OK — смотреть'
    save()
    return
  }
  playing=d?d.id:null
  state(playing,d?(bridge?'loading':'demo'):'idle')
  if(bridge)bridge.tune(playing||'',full)
  save()
}
function render(){
  if(closed)return
  let items=list()
  row=Math.max(0,Math.min(row,items.length-1))
  let d=chosen=items[row], top=Math.max(0,Math.min(row-4,items.length-9)),gt=Math.max(0,Math.min(cursor-4,groups.length-9))
  main.className=full?'full':''
  ui.innerHTML='<header>'+icon(6)+'Телевидение<small></small><b></b></header><section><aside><div class="label">Группы</div>'+
    groups.slice(gt,gt+9).map((g,j)=>{let i=j+gt;return '<div class="cat '+(left&&cursor===i?'focus':i===group?'selected':'')+'" data-cat="'+i+'">'+icon(i<2?i:5)+esc(g)+'</div>'}).join('')+
    '</aside><div><div class="label">Каналы · '+items.length+'</div>'+
    items.slice(top,top+9).map((a,j)=>'<div data-row="'+(j+top)+'" class="row '+(a===d?(left?'selected':'focus'):'')+'"><span class="num">'+a.num+'</span><b class="logo" style="background:'+a.color+'">'+esc(a.logo)+'</b><div class="names">'+esc(a.name)+'</div><span class="star">'+(fav.has(a.id)?'★':'')+'</span></div>').join('')+
    '</div><article>'+(d?'<h1>'+esc(d.name)+'</h1><div class="line">'+esc(d.group)+' · AceServe · ← ← настройки</div>'+(offline?'<p>Сохранённый плейлист</p>':''):'<h1>'+(all.length?'Пока нет избранных каналов':'Нет доступных каналов')+'</h1><p>'+(all.length?'В общем списке нажмите → на нужном канале.':'Проверьте плейлист AceServe.')+'</p>')+
    '</article></section><footer><span><kbd>OK</kbd>'+(left?'Выбрать группу':status==='failed'&&playing===(d&&d.id)?'Повторить':'На весь экран')+'</span>'+
    (d&&!left?'<span><kbd>→</kbd>'+(fav.has(d.id)?'Убрать из избранного':'В избранное')+'</span>':'')+
    '<span><kbd>↑ ↓</kbd>'+(left?'Группы':'Каналы')+'</span><span><kbd>Назад</kbd>В Lampa</span></footer>'
  time()
  clearTimeout(pending)
  if(!d || playing!==d.id || (!full&&!preview)){
    if(!d||full||!playing||!preview)tune(d)
    else pending=setTimeout(()=>tune(d),preview)
  }else if(bridge)bridge.expand(full)
  clearTimeout(hide)
  info.className=''
  if(full&&d){
    info.textContent=d.num+'   '+d.name+'     →  Плеер'
    info.className='on'
    hide=setTimeout(()=>info.className='',2000)
  }
}
function select(i){group=cursor=i;row=0;left=!list().length;render()}
function key(k){
  if(closed)return; if(!groups.length){if(k==='ok')options(true);if(k==='back'&&bridge)bridge.close();return}
  let n=list().length
  if(k==='back'){
    if(full){full=false;render()}
    else if(bridge)bridge.close()
    return
  }
  if((full&&k==='right')||(left&&k==='left')){options();return}
  if(k==='ok'&&chosen&&!left&&!media&&!attached&&status!=='failed'&&playing===chosen.id){full=true;render();tune(chosen);return}
  if(k==='ok'&&chosen&&!left&&playing===chosen.id&&status==='failed'){tune(chosen);return}
  if(full||k==='external'){
    if(k==='external'&&chosen){
      const url=base+'getstream?id='+chosen.id
      if(!window.AndroidJS||typeof AndroidJS.openPlayer!=='function'){
        info.textContent='Внешний плеер недоступен';info.className='on';return
      }
      full=false
      render()
      stop()
      state(chosen.id,'loading')
      try{
        AndroidJS.openPlayer(url,JSON.stringify({url,title:chosen.name,iptv:true}))
      }catch(e){tune(chosen);return}
      scene.querySelector('#state').textContent='Внешний плеер · OK для просмотра здесь'
      window.addEventListener('focus',()=>{if(!closed&&!document.hidden&&!media&&!attached&&chosen)tune(chosen)},{once:true,signal:abort.signal})
      return
    }
    if(k==='left'||k==='ok')full=false
    else if(k==='up'||k==='plus')row=(row+1)%n
    else if(k==='down'||k==='minus')row=(row+n-1)%n
    else return
  }else if(left){
    if(k==='ok'||k==='right'){if(cursor===group&&n)left=false;else return select(cursor)}
    else if(k==='left')return key('back')
    else cursor=Math.max(0,Math.min(groups.length-1,cursor+(k==='up'?-1:k==='down'?1:0)))
  }else if(k==='left'){left=true;cursor=group}
  else if(k==='ok'&&n)full=true
  else if((k==='right'||k==='fav')&&chosen){
    if(fav.has(chosen.id))fav.delete(chosen.id);else fav.add(chosen.id)
    if(!list().length)left=true
    save()
  }else if(n)row=(row+(k==='down'||k==='plus'?1:-1)+n)%n
  render()
}
ui.onclick=e=>{
  let c=e.target.closest('[data-cat]'),r=e.target.closest('[data-row]')
  if(c)select(+c.dataset.cat)
  if(r){row=+r.dataset.row;left=false;render();key(e.target.closest('.star')?'fav':'ok')}
}
scene.onclick=()=>key('ok')

 const keepAwake=setInterval(()=>{
   if(!document.hidden&&(attached||(media&&!media.paused))&&Lampa.Screensaver&&Lampa.Screensaver.resetTimer)Lampa.Screensaver.resetTimer()
 },20000)
 C.add('ace_tv_local',{toggle(){},back:()=>key('back'),enter:()=>key('ok'),left:()=>key('left'),right:()=>key('right'),up:()=>key('up'),down:()=>key('down')})
 C.toggle('ace_tv_local',true)
 window.addEventListener('keydown',capture,true)
 window.addEventListener('keyup',capture,true)
 document.addEventListener('visibilitychange',visibility)
 state(null,'loading');bridge.ready()
}

  function install(){
    var menu=document.querySelector('.menu'), list=menu && menu.querySelector('.menu__list');
    if(!list || menu.dataset.aceTv) return;
    var shows=list.querySelector('[data-action="tv"]');
    if(!shows || !list.querySelector('[data-action="main"]') || !list.querySelector('[data-action="movie"]')) return;
    menu.dataset.aceTv='1';
    var tv=$('<li class="menu__item selector" data-action="acelocal"><div class="menu__ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="14" rx="2" fill="none"/><path d="M8 21h8" /></svg></div><div class="menu__text">Телеканалы</div></li>');
    tv.on('hover:enter',television);
    $(shows).after(tv);
    var style=document.createElement('style');
    style.textContent='.menu[data-ace-tv] .menu__case.nosort,.menu[data-ace-tv] .menu__split,.menu[data-ace-tv] .menu__item:not([data-ace-show]){display:none!important}';
    document.head.appendChild(style);
    function refresh(){
      var items=Array.prototype.slice.call(list.querySelectorAll('.menu__item'));
      var order=['main','movie','tv','acelocal'].map(function(id){return list.querySelector('[data-action="'+id+'"]')});
      var sport=items.find(function(i){return /^(Спорт|Sport|Спорт трансляции)$/i.test(i.textContent.trim())});
      if(sport)order.push(sport);
      order.forEach(function(el,i){
        if(!el)return;
        el.setAttribute('data-ace-show','1');
        if(list.children[i]!==el)list.insertBefore(el,list.children[i]||null);
      });
    }
    refresh();
    new MutationObserver(refresh).observe(list,{childList:true});
  }
  let attempts=0
  function ready(){
    if(window.Lampa&&window.appready&&window.$)install()
    if(!document.querySelector('.menu[data-ace-tv]')&&++attempts<120)setTimeout(ready,500)
  }
  ready()
})();

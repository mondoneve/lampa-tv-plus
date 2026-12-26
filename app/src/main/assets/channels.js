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
 root.innerHTML="<style>*{box-sizing:border-box}:host{margin:0;background:#08090b;color:white;overflow:hidden;font:23px Arial,sans-serif}\nmain{width:1600px;height:900px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) scale(var(--s));background:radial-gradient(ellipse at 86% 20%,#242c32,transparent 58%),#141518;padding:0 56px}\nheader,footer,.cat,.row,.line,.schedule{display:flex;align-items:center}header{height:94px;gap:21px;font-size:28px}svg{width:27px;height:27px;flex:none}small{font-size:20px;color:#ccc;margin-left:auto}\nsection{display:grid;grid-template-columns:258px 443px 1fr;gap:34px}\n.label{font-size:19px;color:#a8abb3;padding:0 14px;height:40px}\n.cat,.row{height:70px;margin-bottom:6px;border-radius:12px;gap:15px;cursor:pointer;padding:0 15px}\n.cat{color:#c6c8cf}.selected{background:#ffffff16;color:white}.row{background:#ffffff0b}\n.row:hover,.cat:hover,.screen:hover{outline:2px solid #ffffff80}\n.focus{background:#fff;color:#16171a}.num{width:24px;text-align:right;font-size:19px;opacity:.65}.logo{width:54px;height:44px;border-radius:9px;display:grid;place-items:center;font:bold 16px Arial;letter-spacing:-1px;color:white}\n.names{flex:1;min-width:0}.names div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:18px;margin-top:3px;opacity:.68}\n.star{font-size:21px;opacity:.84}.screen{position:relative;cursor:pointer;height:404px;border-radius:18px;overflow:hidden;display:grid;place-items:center;background:radial-gradient(ellipse at top,var(--tint),#111318)}\n\n.line{gap:16px;margin:20px 0;color:#cbced4;font-size:20px}.bar{height:5px;border-radius:8px;background:linear-gradient(to right,#fff 60%,#ffffff30 60%);flex:1}\nh1{font-size:38px;letter-spacing:-.7px;margin:24px 0 0}p{font-size:22px;line-height:1.42;color:#c5c7ce;margin:18px 0 24px}.schedule{gap:25px;border-top:1px solid #ffffff1a;height:54px;font-size:22px}.schedule span{color:#a7aab2}\nfooter{position:absolute;bottom:29px;left:56px;right:56px;gap:32px;color:#c2c4cb;font-size:19px}footer span{cursor:pointer}footer span:last-child{margin-left:auto}kbd{font:bold 16px Arial;border:1px solid #aaa;color:white;border-radius:6px;padding:4px 8px;margin-right:6px}\n.full .screen{position:absolute;inset:0;height:100%;z-index:5;border-radius:0}\narticle{padding-top:404px}#scene{position:absolute;top:94px;right:56px;width:719px}\n#scene[hidden]{display:none}\n.full #scene{inset:0;width:100%;height:100%;border-radius:0;cursor:none;outline:0}\n.full #ui,.full .mute{display:none}\n.mute{position:absolute;right:20px;bottom:18px;background:#111b;padding:10px;border-radius:50%;display:flex}\n\n#info{position:absolute;left:55px;bottom:55px;background:#111d;padding:16px 25px;border-radius:12px;font-size:34px;opacity:0;transition:opacity .2s}\n.full #info.on{opacity:1}\n:host,main,.screen{background:transparent}\nmain{overflow:hidden}\nmain:not(.full):before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 86% 20%,#242c32,transparent 58%),#141518;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,0 0,825px 94px,825px 498px,1544px 498px,1544px 94px,825px 94px,0 0)}\n.row.selected{background:#ffffff1a}\n.names,.cat{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.names{font-size:22px}\n.logo{flex:none}\n#scene{background:transparent}\n#state{max-width:90%;text-align:center;line-height:1.55;white-space:pre-line;font-size:23px;padding:20px}\n#scene.busy{background:radial-gradient(ellipse at top,#273445,#101217)}\n\n#scene.busy #state:before{display:block;content:'';margin:0 auto 20px;width:32px;height:32px;border-radius:50%;border:3px solid #ffffff27;border-top-color:white;animation:rotate 1s linear infinite}\n#scene.failed #state:before,#scene.idle #state:before{display:none}\n@keyframes rotate{to{transform:rotate(360deg)}}\nfooter span:last-child{margin-left:auto}\n.star{color:#eaba52}\n.row.focus .star{color:#9e6100}\n#info{max-width:1400px}\nfooter{gap:26px}\n\nmain.full{position:fixed;top:0;left:0;transform:none;width:100vw;height:100vh;padding:0;background:#000}main.full #scene{border-radius:0;overflow:visible}main.full #info{font-size:2.1vw;left:3.5vw;bottom:6vh}main:before{display:none}main{background:radial-gradient(ellipse at 86% 20%,#242c32,transparent 58%),#141518}\n#scene{background:#000} #scene video{width:100%;height:100%;object-fit:contain;position:absolute;inset:0}\n#scene.busy video{opacity:0}\n#scene.busy #state{position:relative}\n#scene:not(.busy) #state{display:none}\n:host{font:23px Arial,sans-serif;color:white;text-align:left;letter-spacing:normal}\n.logo{width:78px;position:relative;overflow:hidden}.logo img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;padding:4px}.logo.loaded{background:#41485b!important}.logo.loaded span{visibility:hidden}.logo.loaded img{opacity:1}.names strong,.upnext,h1{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.names strong{font-weight:500}.onair:empty{display:none}.names .onair{font-size:16px;opacity:.72}.line{margin:10px 0 16px}.when{font-size:18px;color:#75dfcf}.programme{font-size:24px;line-height:1.2;margin:5px 0 10px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.track{height:5px;background:#ffffff25;border-radius:4px;overflow:hidden}.track div{height:100%;background:#32d9bb}.upnext{font-size:19px;color:#d0d5df;margin-top:12px}article{min-width:0}section{grid-template-columns:258px 443px minmax(0,1fr)}</style><main><div id=\"ui\"></div><div class=\"screen\" id=\"scene\"><div class=\"mute\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"white\" stroke-width=\"2\"><path d=\"M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6\"/></svg></div><div id=\"state\"></div><div id=\"info\"></div></div></main>"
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
 let engine=storage.getItem('tvPlus.engine')||'auto'
 if(!['auto','vlc','exo','web'].includes(engine))engine='auto'
 function validNumber(value,min,max){
   return /^[0-9]+$/.test(value)&&Number(value)>=min&&Number(value)<=max
 }
 function storedNumber(key,min,max,defaultValue){
   const value=storage.getItem('tvPlus.'+key)
   return validNumber(value,min,max)?Number(value):defaultValue
 }
 let hz=storedNumber('rate',0,1000,storage.getItem('tvPlus.hz')==='1'?50:0), attached=false
 const defaultPreview=LampaTV.lowMemory()===true?0:350
 const legacy=storage.getItem('tvPlus.preview')
 let preview=storedNumber('delay',0,60000,legacy==='0'?0:legacy==='1'?350:defaultPreview)
 let stall=storedNumber('stall',0,3600,18)
 let directStart=storedNumber('directStart',1,3600,15)
 let aceStart=storedNumber('aceStart',1,3600,35)
 let bufferingSince=null
 function clearStall(){
   clearTimeout(stallTimer);stallTimer=null;bufferingSince=null
 }
 function watchStall(){
   if(bufferingSince===null)bufferingSince=Date.now()
   clearTimeout(stallTimer);stallTimer=null
   if(!stall||!currentChannel||attempt+1>=currentChannel.streams.length)return
   const gen=token
   stallTimer=setTimeout(()=>{
     if(gen===token&&stall&&bufferingSince!==null)fallback()
   },Math.max(0,stall*1000-(Date.now()-bufferingSince)))
 }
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
 let cacheMs=storedNumber('cache',1,60000,900)
 let enabled=storage.getItem('tvPlus.guide')!=='0'
 function options(first=false){LampaTV.settings(first,engine,hz,preview,cacheMs,enabled,stall,directStart,aceStart)}
 function place(){
   if(!attached||closed||!chosen)return
   const r=scene.getBoundingClientRect()
   const clamp=x=>Math.min(1,Math.max(0,x))
   const name=(actual==='vlc'?'libVLC':'ExoPlayer')+sourceLabel()
   LampaTV.layout(clamp(r.left/innerWidth),clamp(r.top/innerHeight),
     clamp(r.width/innerWidth),clamp(r.height/innerHeight),full,hz,
     (full?chosen.num+'  '+chosen.name+'    ':'')+name+(full?'    → Плеер':''))
 }
 window.tvStatus=(ticket,value)=>{
   if(ticket!==token||closed||!attached)return
   if(value==='buffering'){
     if(status==='live'&&bufferingSince===null)watchStall()
     return
   }
   clearStall()
   clearTimeout(timer)
   if(value==='failed')fallback()
   else state(playing,'live')
 }
 const configURL='https://raw.githubusercontent.com/mondoneve/lampa-tv-plus/main/docs/tv-settings.json'
 let configRequest=null,noticeTimer
 const notice=document.createElement('div')
 notice.style.cssText='position:absolute;bottom:10%;left:50%;transform:translateX(-50%);z-index:10;padding:14px 22px;background:#1f2937;color:white;border-radius:10px;font:2.4vh Arial;text-align:center;pointer-events:none'
 notice.hidden=true
 root.appendChild(notice)
 function configNotice(text,loading=false){
   clearTimeout(noticeTimer)
   notice.textContent=text
   notice.hidden=false
   if(!loading)noticeTimer=setTimeout(()=>{notice.hidden=true},4000)
 }
 function readSettings(data){
   const limits={refreshHz:[0,1000],previewMs:[0,60000],vlcCacheMs:[1,60000],
     failoverSeconds:[0,3600],directStartSeconds:[1,3600],aceStartSeconds:[1,3600]}
   if(!data||data.version!==1||!['auto','vlc','exo','web'].includes(data.engine)||
      typeof data.guide!=='boolean'||Object.keys(data).length!==9)throw Error('schema')
   for(const [key,[min,max]] of Object.entries(limits)){
     const n=data[key]
     if(key==='previewMs'&&n==='auto')continue
     if(!Number.isInteger(n)||n<min||n>max)throw Error('range')
   }
   return {engine:data.engine,rate:data.refreshHz,delay:data.previewMs==='auto'?defaultPreview:data.previewMs,
     cache:data.vlcCacheMs,stall:data.failoverSeconds,directStart:data.directStartSeconds,
     aceStart:data.aceStartSeconds,guide:data.guide?'1':'0'}
 }
 function saveSettings(values){
   const old=[]
   try{
     for(const [key,value] of Object.entries(values)){
       const name='tvPlus.'+key,prev=storage.getItem(name)
       if(prev===String(value))continue
       storage.setItem(name,String(value))
       old.push([name,prev])
     }
   }catch(e){
     for(const [k,v] of old.reverse()){
       if(v===null)storage.removeItem(k)
       else storage.setItem(k,v)
     }
     throw e
   }
 }
 async function receiveSettings(){
   if(configRequest)return
   const req=configRequest=new AbortController()
   const deadline=setTimeout(()=>req.abort(),10000)
   configNotice('Получаем настройки…',true)
   let error='Не удалось загрузить настройки. Проверьте подключение.',v
   try{
     const r=await fetch(configURL+'?t='+Date.now(),{credentials:'omit',cache:'no-store',
       redirect:'error',referrerPolicy:'no-referrer',signal:req.signal})
     if(!r.ok)throw Error('HTTP')
     error='Ошибка в файле настроек. Настройки не изменены.'
     if(Number(r.headers.get('content-length'))>8192)throw Error('size')
     const text=await r.text()
     if(closed||configRequest!==req)return
     if(text.length>8192)throw Error('size')
     v=readSettings(JSON.parse(text))
     error='Не удалось сохранить настройки на телевизоре.'
     saveSettings(v)
   }catch(e){
     if(!closed&&configRequest===req)configNotice(req.signal.aborted?'Сервер не ответил за 10 секунд':error)
     return
   }finally{
     clearTimeout(deadline)
     if(configRequest===req)configRequest=null
   }
   const restart=engine!==v.engine||(actual==='vlc'&&cacheMs!==v.cache)
   const delayChanged=preview!==v.delay
   engine=v.engine;hz=v.rate;preview=v.delay;cacheMs=v.cache;stall=v.stall
   directStart=v.directStart;aceStart=v.aceStart;enabled=v.guide==='1'
   if(bufferingSince!==null)watchStall()
   if(restart&&chosen&&!document.hidden)tune(chosen)
   else if(delayChanged&&!full&&!document.hidden)render()
   else place()
   showGuide();loadGuide()
   configNotice('Настройки с сервера применены')
 }
 window.tvOption=async(command,value)=>{
   if(closed)return
   if(command==='receiveSettings')return receiveSettings()
   if(configRequest){
     configRequest.abort();configRequest=null;notice.hidden=true
   }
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
       if(!closed)Lampa.Noty.show('Проверьте адрес и формат плейлиста M3U')
     }
   }else if(command==='engine'&&['auto','vlc','exo','web'].includes(value)){
     engine=value;storage.setItem('tvPlus.engine',engine)
     if(chosen)tune(chosen)
   }else if(command==='preview'){
     if(!validNumber(value,0,60000))return
     preview=Number(value)
     storage.setItem('tvPlus.delay',String(preview))
     if(!full)render()
   }else if(command==='cache'&&validNumber(value,1,60000)){
     if(cacheMs===Number(value))return
     cacheMs=Number(value)
     storage.setItem('tvPlus.cache',String(cacheMs))
     if(actual==='vlc'&&chosen)tune(chosen)
   }else if(command==='stall'&&validNumber(value,0,3600)){
     stall=Number(value)
     storage.setItem('tvPlus.stall',String(stall))
     if(bufferingSince!==null)watchStall()
   }else if((command==='directStart'||command==='aceStart')&&validNumber(value,1,3600)){
     if(command==='aceStart')aceStart=Number(value)
     else directStart=Number(value)
     storage.setItem('tvPlus.'+command,String(Number(value)))
   }else if(command==='guide'){
     enabled=!enabled
     storage.setItem('tvPlus.guide',enabled?'1':'0')
     showGuide();loadGuide()
   }else if(command==='reset'){
     engine='auto';hz=0;preview=defaultPreview;cacheMs=900;stall=18;directStart=15;aceStart=35
     for(const name of ['engine','hz','rate','preview','delay','cache','stall','directStart','aceStart'])storage.removeItem('tvPlus.'+name)
     if(chosen)tune(chosen)
   }else if(command==='refresh'&&validNumber(value,0,1000)){
     hz=Number(value);storage.setItem('tvPlus.rate',String(hz));place()
   }else if(command==='external'&&chosen)key('external')
 }
 window.addEventListener('resize',place)
 function stop(){
   if(attached){attached=false;LampaTV.close()}
   ++token
   clearTimeout(timer);clearStall();clearInterval(progressTimer)
   if(media){media.onplaying=media.onerror=media.onended=media.onwaiting=null;media.muted=true;media.pause()}
   if(instance){try{instance.destroy()}catch(e){}instance=null}
   if(media){media.removeAttribute('src');media.load();media.remove();media=null}
   release(session);session=null
 }
 let attempt=0,actual='',currentChannel=null
 function sourceLabel(){
   const streams=currentChannel&&currentChannel.streams
   return streams?' · '+streams[attempt].kind+(streams.length>1?' · '+(attempt+1)+'/'+streams.length:''):''
 }
 function fallback(){
   if(stall>0&&!closed&&currentChannel&&chosen&&chosen.id===playing&&attempt+1<currentChannel.streams.length){
     attempt++
     state(playing,'loading')
     scene.querySelector('#state').textContent='Резервный источник'+sourceLabel()
     connect(playing)
   }else{stop();state(playing,'failed')}
 }
 async function connect(id,retry=false){
   const spec=id&&currentChannel&&currentChannel.streams[attempt]
   actual=spec?pickEngine(engine,spec):''
   if(spec&&!closed&&!document.hidden&&actual!=='web'&&attached)attached=false
   stop()
   if(!spec||closed||document.hidden)return
   const startupMs=(spec.query?aceStart:directStart)*1000
   if(actual!=='web'){
     attached=true
     const ticket=token
     const arg=spec.query==='id='+spec.key?spec.key:JSON.stringify(spec)
     LampaTV.play(arg,actual,ticket,cacheMs)
     place()
     timer=setTimeout(()=>window.tvStatus(ticket,'failed'),startupMs)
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
       clearTimeout(timer);clearStall()
       if(instance){instance.destroy();instance=null}
       state(id,'loading')
       timer=setTimeout(()=>fail('timeout'),startupMs)
       v.src=session.playback_url
       play()
       return
     }
     fallback()
   }
   function play(){
     const p=v.play()
     if(p)p.catch(e=>{if(gen===token&&e.name!=='AbortError'&&e.name!=='NotSupportedError')fail(e.name)})
   }
   v.onwaiting=()=>{
     if(!started||gen!==token||bufferingSince!==null)return
     if(attempt+1<currentChannel.streams.length){
       watchStall()
       return
     }
     // WebView can recover the same URL even when there is no backup.
     clearTimeout(stallTimer)
     stallTimer=setTimeout(()=>{
       if(gen!==token||!v.paused&&v.readyState>=3)return
       if(!retry){state(id,'loading');connect(id,true)}
       else fail('stalled')
     },14000)
   }
   v.onplaying=()=>{
     if(gen!==token)return
     clearTimeout(timer);clearStall();clearInterval(progressTimer)
     state(id,'live')
     if(!started)report('play '+Math.round(performance.now()-since)+' '+v.videoWidth+'x'+v.videoHeight+' native='+native)
     started=true
   }
   v.onerror=()=>{if(!instance)fail('media')}
   v.onended=()=>fail('end')
   timer=setTimeout(()=>{if(gen===token)fallback()},startupMs)
   try{
     let s={playback_url:spec.url}
     if(spec.query){
       const query=spec.query.includes('&pid=')?spec.query:spec.query+'&pid='+String(Date.now()%1000000000)
       const r=await fetch(base+'manifest.m3u8?format=json&live_buffer=3&transcode_audio=1&'+query,{cache:'no-store'})
       s=(await r.json()).response
       if(!s||!s.playback_url.startsWith(base+'m/'))throw Error('session')
       if(gen!==token){release(s);return}
     }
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
   if(configRequest)configRequest.abort()
   clearTimeout(noticeTimer)
   clearTimeout(pending);clearTimeout(hide);clearInterval(clock);clearInterval(keepAwake)
   window.removeEventListener('resize',resize)
   window.removeEventListener('keydown',capture,true)
   window.removeEventListener('keyup',capture,true)
   document.removeEventListener('visibilitychange',visibility)
   window.removeEventListener('resize',place)
   clearTimeout(guideTimer);delete window.tvGuide
   for(const e of logoPool.values())if(e.src.startsWith('blob:'))URL.revokeObjectURL(e.src)
   logoPool.clear()
   if(logoDB){pruneLogos();logoDB.then(db=>{if(db)db.close()})}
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
   tune(id){currentChannel=chosen;attempt=0;connect(id)},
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
         const previousId=chosen&&resolveId(updated,chosen.id)
         if(updated.length&&(!chosen||updated.some(a=>a.id===previousId))){
           fav=new Set([...fav].map(id=>resolveId(updated,id)))
           const prev=chosen,groupName=groups[group],pos=groups[cursor]
           all=updated;groups=categories()
           group=Math.max(0,groups.indexOf(groupName));cursor=Math.max(0,groups.indexOf(pos))
           if(prev&&!list().some(d=>d.id===previousId))group=cursor=0
           row=prev?Math.max(0,list().findIndex(d=>d.id===previousId)):0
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
const guideRows=new Map(), requested=new Map(), logoPool=new Map()
function attrMap(header){
  const values=Object.create(null)
  header.replace(/([\w-]+)\s*=\s*"([^"]*)"/g,(_,k,v)=>{values[k.toLowerCase()]=v.trim()})
  return values
}
function streamSpec(line,opts,hint){
  if(line.length>4096||/[\x00-\x1f\\]/.test(line))return
  const ace=line.match(/^(?:acestream:\/\/|http:\/\/(?:127\.0\.0\.1|localhost):6878\/ace\/getstream\?(id|infohash)=)([a-f0-9]{40})(?:&pid=(\d{1,10}))?$/i)
  if(ace){
    const type=(ace[1]||'id').toLowerCase(), hash=ace[2].toLowerCase()
    const query=type+'='+hash+(ace[3]?'&pid='+ace[3]:'')
    return {url:'http://127.0.0.1:6878/ace/getstream?'+query,kind:'AceServe',query,
      key:type==='id'?hash:'infohash:'+hash}
  }
  try{
    const u=new URL(line)
    if(!['http:','https:','rtsp:'].includes(u.protocol)||!u.hostname||u.username||u.password||
       /^(localhost|127\.|0\.|\[::1\])/.test(u.hostname))return
    const path=u.pathname.toLowerCase()
    const kind=u.protocol==='rtsp:'?'RTSP':hint==='hls'||path.endsWith('.m3u8')?'HLS':
      hint==='dash'||path.endsWith('.mpd')?'DASH':hint==='ts'||path.endsWith('.ts')?'TS':'HTTP'
    return {url:u.href,kind,key:u.href,...opts}
  }catch(e){}
}
function pickEngine(pref,s){
  if(pref==='web'&&(s.query||s.kind==='HLS'&&!s.ua&&!s.ref))return 'web'
  if(pref==='vlc'||pref==='exo')return pref
  return ['HLS','DASH'].includes(s.kind)?'exo':'vlc'
}
const deferFhd=typeof LampaTV!=='undefined'&&typeof LampaTV.belowFullHd==='function'&&LampaTV.belowFullHd()===true
function resolveId(items,id){
  if(!id||items.some(d=>d.id===id))return id
  const match=items.find(d=>d.streams.some(s=>s.key===id))
  return match?match.id:id
}
function parse(s){
  const items=[],seen=new Map()
  let name='',fields={},header={},opts={}
  for(let line of s.split(/\r?\n/)){
    line=line.trim()
    if(/^#EXTM3U(?:\s|$)/.test(line)){header=attrMap(line);continue}
    if(line.startsWith('#EXTINF:')){
      opts={}
      const parts=line.match(/^#EXTINF:((?:"[^"]*"|[^",])*)\s*,(.*)$/)
      fields=attrMap(parts?parts[1]:'')
      name=parts?parts[2].trim():''
      continue
    }
    const option=line.match(/^#EXTVLCOPT:http-(user-agent|referrer|referer)=([\x20-\x7e]{1,512})$/i)
    if(option){
      if(option[1].toLowerCase()==='user-agent')opts.ua=option[2]
      else if(/^https?:\/\/\S+$/i.test(option[2]))opts.ref=option[2]
    }
    if(!line||line.startsWith('#'))continue
    const stream=streamSpec(line,opts,fields['x-format'])
    if(stream&&name){
      const groupKey=fields['x-channel-id']
      if(groupKey){
        const height=fields['x-channel-height']
        if(/^[1-9][0-9]{0,4}$/.test(height))stream.height=Number(height)
        const value=fields['x-channel-priority']
        if(/^[+-]?\d+$/.test(value)&&Number.isSafeInteger(Number(value)))stream.priority=Number(value)
      }
      const id=groupKey?'group:'+groupKey:stream.key
      const prior=seen.get(id)
      if(prior){
        if(groupKey)prior.streams.push(stream)
        name=''
        continue
      }
      const tag=(name.match(/\[([^\]]+)\]$/)||[])[1]
      const title=name.replace(/\s*\[[^\]]+\]$/,'').trim()||name
      const tags=(fields['group-title']||'').split(';').map(t=>t.trim()).filter(Boolean)
      if(!tags.length)tags.push(labels[tag]||tag||'Другие')
      const logo=title.replace(/ HD$| 1080$/,'').split(' ')[0].slice(0,5).toUpperCase()
      const color=title.startsWith('Матч')?'#db4529':['#c83c34','#2f58b1','#6641a9','#16787e','#255389','#a23f71'][title.charCodeAt(0)%6]
      let image=''
      try{
        const u=new URL(fields['tvg-logo'])
        if(u.protocol==='https:'&&!u.username&&!u.password)image=u.href
      }catch(e){}
      const ch=fields['tvg-chno'],guideId=fields['tvg-id']||'',alias=fields['x-guide']||''
      const source=alias?(header['x-guide-'+alias.toLowerCase()]||alias):(header['x-tvg-url']||header['url-tvg']||'')
      items.push({id,streams:[stream],name:title,group:tags[0],tags,logo,image,color,source,guideId,
        num:/^[1-9]\d{0,3}$/.test(ch)?Number(ch):items.length+1})
      seen.set(id,items[items.length-1])
    }
    name=''
  }
  // Rank sources only. Metadata and the channel position stay with the first entry.
  for(const item of items){
    if(item.streams.length<2)continue
    const ranked=item.streams.map((stream,index)=>({stream,index,
      deferred:deferFhd&&stream.height>=1080?1:0,
      rank:stream.priority===undefined?Infinity:stream.priority}))
    ranked.sort((a,b)=>a.deferred-b.deferred||a.rank-b.rank||a.index-b.index)
    const urls=new Set()
    item.streams=[]
    for(const {stream} of ranked){
      if(urls.has(stream.url))continue
      urls.add(stream.url)
      item.streams.push(stream)
    }
  }
  items.hideFavorites=header['x-favorites']==='off'
  items.groupOrder=(header['x-group-order']||'').split(';').map(t=>t.trim()).filter(Boolean)
  return items
}
function categories(){
  const names=new Set(['Все каналы'])
  if(!all.hideFavorites)names.add('Избранное')
  const available=new Set()
  all.forEach(d=>d.tags.forEach(t=>available.add(t)))
  for(const name of all.groupOrder||[])if(available.has(name))names.add(name)
  available.forEach(t=>names.add(t))
  return Array.from(names)
}
const logoWeek=7*86400000
let logoDB
function openLogos(){
  if(!logoDB)logoDB=new Promise(resolve=>{
    if(!window.indexedDB)return resolve(null)
    const req=window.indexedDB.open('tvPlusChannelLogos',1)
    req.onupgradeneeded=()=>req.result.createObjectStore('pictures')
    req.onerror=req.onblocked=()=>resolve(null)
    req.onsuccess=()=>{
      const db=req.result
      db.onversionchange=()=>db.close()
      resolve(db)
    }
  }).catch(()=>null)
  return logoDB
}
async function logoFile(url,entry){
  try{
    const db=await openLogos()
    if(!db)return
    return await new Promise(resolve=>{
      const tx=db.transaction('pictures',entry?'readwrite':'readonly')
      const store=tx.objectStore('pictures')
      const request=entry?store.put(entry,url):store.get(url)
      tx.oncomplete=()=>resolve(request.result)
      tx.onabort=tx.onerror=()=>resolve()
    })
  }catch(e){return undefined}
}
function pruneLogos(){
  if(!logoDB)return
  logoDB.then(db=>{
    if(!db)return
    const keep=new Set(all.map(d=>d.image))
    const req=db.transaction('pictures','readwrite').objectStore('pictures').openCursor()
    req.onsuccess=()=>{
      const c=req.result
      if(!c)return
      if(!keep.has(c.key)&&Date.now()-c.value.saved>30*86400000)c.delete()
      c.continue()
    }
  }).catch(()=>{})
}
async function downloadLogo(url){
  const cancel=new AbortController()
  const timer=setTimeout(()=>cancel.abort(),10000)
  try{
    const opts={cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:cancel.signal}
    let response
    try{response=await fetch(url,opts)}
    catch(e){
      // EPG.ONE redirects its PNGs to a CORS-enabled HTTP mirror.
      if(location.protocol!=='http:'||!/^https:\/\/epg\.one\/img2\/\d+\.png$/.test(url))throw e
      response=await fetch('http://ru.epg.one'+new URL(url).pathname,opts)
    }
    if(!response.ok||Number(response.headers.get('content-length'))>1500000)throw Error('Image unavailable')
    const blob=await response.blob()
    if(!blob.size||blob.size>1500000||!blob.type.startsWith('image/'))throw Error('Invalid image')
    const probe=new Image()
    const src=URL.createObjectURL(blob)
    try{
      await new Promise((ok,fail)=>{probe.onload=ok;probe.onerror=fail;probe.src=src})
    }finally{URL.revokeObjectURL(src)}
    return blob
  }finally{clearTimeout(timer)}
}
async function loadLogo(url,display){
  const old=await logoFile(url)
  if(old&&old.blob){
    display(old.blob)
    const age=Date.now()-old.saved
    if(age>=0&&age<logoWeek)return
  }
  if(closed)return
  try{
    const blob=await downloadLogo(url)
    display(blob)
    await logoFile(url,{saved:Date.now(),blob})
  }catch(e){
    // Hosts that disallow cross-origin reads can still serve a regular image.
    if(!old)display(null)
  }
}
function drawLogos(){
  if(!ui.querySelectorAll||full)return
  const items=list()
  for(const node of ui.querySelectorAll('[data-row]')){
    const d=items[Number(node.dataset.row)]
    if(!d||!d.image)continue
    const box=node.querySelector('.logo')
    let entry=logoPool.get(d.image)
    if(!entry){
      entry={src:'',boxes:new Set()}
      logoPool.set(d.image,entry)
      loadLogo(d.image,blob=>{
        if(closed)return
        const prev=entry.src
        entry.src=blob?URL.createObjectURL(blob):d.image
        for(const target of entry.boxes){
          if(target.isConnected)paintLogo(target,entry.src)
          else entry.boxes.delete(target)
        }
        if(prev.startsWith('blob:'))URL.revokeObjectURL(prev)
      })
    }
    for(const target of entry.boxes)if(!target.isConnected)entry.boxes.delete(target)
    entry.boxes.add(box)
    if(entry.src)paintLogo(box,entry.src)
  }
}
function paintLogo(box,src){
  const img=new Image()
  img.referrerPolicy='no-referrer'
  img.decoding='async'
  img.alt=''
  img.onload=()=>{
    if(!box.isConnected||box.dataset.request!==src)return
    const prior=box.querySelector('img')
    if(prior)prior.remove()
    box.appendChild(img)
    box.classList.add('loaded')
  }
  box.dataset.request=src
  img.src=src
}
function guideKey(d){return d.source+'|'+d.guideId}
function hour(t){const date=new Date(t);return ('0'+date.getHours()).slice(-2)+':'+('0'+date.getMinutes()).slice(-2)}
function upcoming(d,now){if(!enabled)return [];return (guideRows.get(guideKey(d))||[]).filter(e=>e[1]>now).slice(0,2)}
function showGuide(){
  if(full||closed||!chosen||!ui.querySelectorAll)return
  const now=Date.now(),items=list()
  for(const node of ui.querySelectorAll('[data-row]')){
    const d=items[Number(node.dataset.row)]
    if(!d)continue
    const e=upcoming(d,now)[0]
    node.querySelector('.onair').textContent=e&&e[0]<=now?e[2]:''
  }
  const panel=ui.querySelector('#guide')
  if(!panel)return
  const [e,next]=upcoming(chosen,now)
  if(!e){panel.innerHTML='';return}
  const playing=e[0]<=now
  const pct=playing?Math.min(100,Math.floor((now-e[0])*100/(e[1]-e[0]))):0
  panel.innerHTML='<div class="when">'+(playing?'Сейчас':'Далее')+' · '+hour(e[0])+' – '+hour(e[1])+'</div>'+
    '<div class="programme">'+esc(e[2])+'</div>'+
    (playing?'<div class="track"><div style="width:'+pct+'%"></div></div>':'')+
    (next?'<div class="upnext">'+hour(next[0])+' · '+esc(next[2])+'</div>':'')
}
window.tvGuide=payload=>{
  if(closed)return
  for(const [id,events] of Object.entries(payload.rows)){
    guideRows.set(payload.source+'|'+id,events.sort((a,b)=>a[0]-b[0]))
  }
  showGuide()
}
const readGuides=new Set()
let guideTimer
function loadGuide(){
  clearTimeout(guideTimer)
  if(!enabled||!chosen||!chosen.source||!chosen.guideId||document.hidden)return
  const source=chosen.source
  const ids=all.filter(d=>d.source===source&&d.guideId).map(d=>d.guideId).sort().join('|')
  const key=JSON.stringify([source,ids])
  if(!readGuides.has(key)){
    readGuides.add(key)
    LampaTV.cachedListings(source,ids)
  }
  if(Date.now()-(requested.get(key)||0)<1800000)return
  guideTimer=setTimeout(()=>{
    if(closed||document.hidden)return
    requested.set(key,Date.now())
    LampaTV.listings(source,ids)
  },1200)
}
function list(){return group===0?all:all.filter(d=>!all.hideFavorites&&group===1?fav.has(d.id):d.tags.includes(groups[group]))}
function start(text,prefs,cached){
  all=parse(text);offline=cached
  let p=JSON.parse(prefs||'{}')
  fav=new Set((p.fav||[]).map(id=>resolveId(all,id)))
  p.last=resolveId(all,p.last)
  groups=categories()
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
const clock=setInterval(()=>{if(ui.firstChild){time();showGuide();loadGuide()}},15000)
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
    groups.slice(gt,gt+9).map((g,j)=>{let i=j+gt;return '<div class="cat '+(left&&cursor===i?'focus':i===group?'selected':'')+'" data-cat="'+i+'">'+icon(i===0?0:!all.hideFavorites&&i===1?1:5)+esc(g)+'</div>'}).join('')+
    '</aside><div><div class="label">Каналы · '+items.length+'</div>'+
    items.slice(top,top+9).map((a,j)=>'<div data-row="'+(j+top)+'" class="row '+(a===d?(left?'selected':'focus'):'')+'"><span class="num">'+a.num+'</span><b class="logo" style="background:'+a.color+'"><span>'+esc(a.logo)+'</span></b><div class="names"><strong>'+esc(a.name)+'</strong><div class="onair"></div></div><span class="star">'+(!all.hideFavorites&&fav.has(a.id)?'★':'')+'</span></div>').join('')+
    '</div><article>'+(d?'<h1>'+esc(d.name)+'</h1><div class="line">'+esc(d.group)+' · '+d.streams[0].kind+(d.streams.length>1?' + '+(d.streams.length-1)+' рез.':'')+' · ← ← настройки</div><div id="guide"></div>'+(offline?'<p>Сохранённый плейлист</p>':''):'<h1>'+(all.length?'Пока нет избранных каналов':'Нет доступных каналов')+'</h1><p>'+(all.length?'В общем списке нажмите → на нужном канале.':'Проверьте плейлист M3U.')+'</p>')+
    '</article></section><footer><span><kbd>OK</kbd>'+(left?'Выбрать группу':status==='failed'&&playing===(d&&d.id)?'Повторить':'На весь экран')+'</span>'+
    (d&&!left&&!all.hideFavorites?'<span><kbd>→</kbd>'+(fav.has(d.id)?'Убрать из избранного':'В избранное')+'</span>':'')+
    '<span><kbd>↑ ↓</kbd>'+(left?'Группы':'Каналы')+'</span><span><kbd>Назад</kbd>В Lampa</span></footer>'
  time();drawLogos();showGuide();loadGuide()
  clearTimeout(pending)
  if(!d || playing!==d.id || (!full&&!preview) || (currentChannel&&currentChannel!==d&&JSON.stringify(currentChannel.streams)!==JSON.stringify(d.streams))){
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
      const url=(chosen.streams[chosen.id===playing?attempt:0]||chosen.streams[0]).url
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
    if(all.hideFavorites)return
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

// Run with node tests/channels.cjs. No network, TV or credentials needed.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict')
const code = fs.readFileSync('app/src/main/assets/channels.js','utf8')
async function run(cached, low=false, mixed=false) {
 const calls=[], events={}, data={}, nodes={}
 const ids=['a','b'].map(c=>c.repeat(40))
 const playlist=mixed?[
   '#EXTM3U','#EXTINF:-1 x-channel-id="snow",Snow','https://example.com/live.mpd',
   '#EXTINF:-1 x-channel-id="snow" x-channel-priority="1",Snow',
   '#EXTVLCOPT:http-user-agent=Channel Test','#EXTVLCOPT:http-referrer=https://example.com/',
   'https://example.com/a.m3u8?key=123',
   '#EXTINF:-1 x-channel-id="snow" x-channel-priority="2",Snow','acestream://'+ids[0],
   '#EXTINF:-1,Other','rtsp://example.com/video',
 ].join('\n'):ids.map((id,i)=>'#EXTINF:-1,Channel '+i+' [RU]\nhttp://127.0.0.1:6878/ace/getstream?id='+id).join('\n')
 if(cached)data['aceTV.m3u']=playlist+'\n#EXTINF:-1,Invalid\nhttps://example.com/invalid'
 const el=()=>({style:{setProperty(){}},attachShadow(){return this},remove(){},appendChild(){},
   querySelector(s){return nodes[s]??=el()},getBoundingClientRect(){return {width:700,height:400,left:100,top:50}}})
 const timers=new Map()
 const ctx={fetch:async()=>({ok:true,text:async()=>playlist}),document:{createElement:el,body:el(),addEventListener(){},removeEventListener(){},querySelector(){return null}},
   innerWidth:1600,innerHeight:900,localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v,removeItem:k=>delete data[k]},
   setInterval(){},clearInterval(){},setTimeout(fn,ms){timers.set(fn,ms);return fn},clearTimeout(fn){timers.delete(fn)},AbortController,URL,console,
   addEventListener:(k,f)=>events[k]=f, removeEventListener(){},
   Lampa:{Controller:{add(){},toggle(){}}},LampaTV:new Proxy({},{get:(_,cmd)=>cmd==='lowMemory'?()=>low:(...args)=>calls.push([cmd,...args])})}
 ctx.window=ctx
 vm.runInNewContext(code.replace('let active=false','window.openTV=television;let active=false'),ctx)
 ctx.openTV()
 const key=k=>events.keydown({type:'keydown',key:k,preventDefault(){},stopImmediatePropagation(){}})
 const last=cmd=>calls.filter(c=>c[0]===cmd).at(-1)
 if(!cached){
   assert.equal(last('settings')[1],true)
   await ctx.tvOption('playlist','https://example.com/public.m3u')
   assert.equal(data['aceTV.m3u'],playlist)
 }
 if(mixed){
   const first=last('play')
   assert.equal(first[2],'exo')
   assert.equal(JSON.parse(first[1]).ref,'https://example.com/')
   assert.equal(JSON.parse(first[1]).ua,'Channel Test')
   ctx.tvStatus(first[3],'live')
   key('Enter')
   assert.equal(last('play'),first)
   ctx.tvStatus(first[3],'buffering')
   const stall=[...timers.keys()].find(f=>timers.get(f)===18000)
   assert.ok(stall)
   ctx.tvStatus(first[3],'live')
   assert(!timers.has(stall))
   ctx.tvStatus(first[3],'failed')
   const backup=last('play')
   assert.equal(backup[1],ids[0])
   assert.equal(backup[2],'vlc')
   assert.equal(last('layout')[5],true)
   ctx.tvStatus(first[3],'failed')
   assert.equal(backup,last('play'))
   ;[...timers.keys()].find(f=>timers.get(f)===35000)()
   const third=last('play')
   assert.equal(JSON.parse(third[1]).kind,'DASH')
   assert.equal(JSON.parse(third[1]).ua,undefined)
   ctx.tvStatus(third[3],'failed')
   assert.equal(calls.at(-1)[0],'close')
   key('Enter')
   assert.equal(last('play')[1],first[1])
   ctx.tvOption('engine','vlc')
   assert.equal(last('play')[2],'vlc')
   key('ArrowDown')
   assert.equal(JSON.parse(last('play')[1]).kind,'RTSP')
   key('Escape');key('Escape')
   return
 }
 if(low){
   assert.equal(last('play'),undefined)
   key('ArrowDown')
   key('ArrowRight')
   assert.equal(last('play'),undefined)
   key('Enter')
   assert.equal(last('play')[1],ids[1])
   assert.equal(last('play')[4],900)
   for(const ms of [400,900,1800,3000,6000,9000]){
     await ctx.tvOption('cache',String(ms))
     assert.equal(last('play')[4],ms)
   }
   await ctx.tvOption('cache','-10')
   assert.equal(data['tvPlus.cache'],'9000')
   key('Escape')
   assert.equal(calls.at(-1)[0],'close')
   key('ArrowLeft');key('ArrowLeft')
   assert.equal(last('settings')[4],0)
   await ctx.tvOption('preview','350')
   assert.equal(last('play')[4],9000)
   assert.equal(last('layout')[5],false)
   await ctx.tvOption('refresh')
   await ctx.tvOption('reset')
   assert.equal(calls.at(-1)[0],'close')
   key('ArrowLeft')
   assert.equal(last('settings')[3],false)
   assert.equal(data['tvPlus.cache'],undefined)
   assert.deepEqual(JSON.parse(data['aceTV.prefs']).fav,[ids[1]])
   assert.ok(data['aceTV.m3u'])
   key('Escape')
   return
 }
 assert.equal(last('play')[1],ids[0])
 assert.match(ctx.tvWebReport(),/Нет активного/)
 assert.equal(last('layout')[5],false)
 if(cached){
   for(const ms of [100,350,700,1500]){
     await ctx.tvOption('preview',String(ms))
     const before=last('play')
     key('ArrowDown')
     assert.equal(last('play'),before)
     const timer=[...timers.keys()].find(f=>timers.get(f)===ms)
     assert.ok(timer)
     key('ArrowUp')
     assert.equal(timers.has(timer),false)
     key('ArrowDown')
     const next=[...timers.keys()].find(f=>timers.get(f)===ms)
     next()
     assert.notEqual(last('play'),before)
     assert.equal(data['tvPlus.delay'],String(ms))
   }
   await ctx.tvOption('preview','0')
   const play=last('play')
   key('ArrowDown')
   assert.equal(last('play'),play)
   assert.equal(calls.at(-1)[0],'close')
   key('Enter')
   assert.equal(last('layout')[5],true)
   key('Escape')
   assert.equal(calls.at(-1)[0],'close')
   key('Escape')
   assert.equal(ctx.tvWebReport,undefined)
   return
 }
 key('Enter')
 assert.equal(last('layout')[5],true)
 assert.equal(last('layout')[6],false)
 assert.equal(calls.filter(c=>c[0]==='play').length,1)
 const old=last('play')[3]
 key('ArrowUp')
 assert.equal(last('play')[1],ids[1])
 ctx.tvStatus(old,'failed')
 assert.equal(last('close'),undefined)
 key('ArrowUp')
 assert.equal(last('play')[1],ids[0])
 key('ArrowRight')
 assert.equal(last('settings')[1],false)
 ctx.tvOption('engine','exo')
 assert.equal(last('play')[2],'exo')
 ctx.tvOption('refresh')
 assert.equal(last('layout')[6],true)
 ctx.tvOption('refresh')
 assert.equal(last('layout')[6],false)
 key('Escape')
 assert.equal(last('layout')[5],false)
 const failed=last('play')[3]
 ctx.tvStatus(failed,'failed')
 assert.equal(calls.at(-1)[0],'close')
 key('Enter')
 assert.ok(last('play')[3]>failed)
 key('ArrowRight')
 assert.deepEqual(JSON.parse(data['aceTV.prefs']).fav,[ids[0]])
 key('Escape')
 assert.equal(calls.at(-1)[0],'close')
 assert.equal(ctx.tvStatus,undefined)
}
Promise.all([run(false,false,true),run(false),run(true),run(true,true)]).then(()=>console.log('Channel navigation, preview, stale events, preferences and teardown passed'))

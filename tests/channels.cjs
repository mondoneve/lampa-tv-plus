// Run with node tests/channels.cjs. No network, TV or credentials needed.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict')
const code = fs.readFileSync('app/src/main/assets/channels.js','utf8')
async function run(cached) {
 const calls=[], events={}, data={}, nodes={}
 const ids=['a','b'].map(c=>c.repeat(40))
 const playlist=ids.map((id,i)=>'#EXTINF:-1,Channel '+i+' [RU]\nhttp://127.0.0.1:6878/ace/getstream?id='+id).join('\n')
 if(cached)data['aceTV.m3u']=playlist+'\n#EXTINF:-1,Invalid\nhttps://example.com/invalid'
 const el=()=>({style:{setProperty(){}},attachShadow(){return this},remove(){},appendChild(){},
   querySelector(s){return nodes[s]??=el()},getBoundingClientRect(){return {width:700,height:400,left:100,top:50}}})
 const ctx={fetch:async()=>({ok:true,text:async()=>playlist}),document:{createElement:el,body:el(),addEventListener(){},removeEventListener(){},querySelector(){return null}},
   innerWidth:1600,innerHeight:900,localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},
   setInterval(){},clearInterval(){},setTimeout(){},clearTimeout(){},AbortController,URL,console,
   addEventListener:(k,f)=>events[k]=f, removeEventListener(){},
   Lampa:{Controller:{add(){},toggle(){}}},LampaTV:new Proxy({},{get:(_,cmd)=>(...args)=>calls.push([cmd,...args])})}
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
 assert.equal(last('play')[1],ids[0])
 assert.equal(last('layout')[5],false)
 key('Enter')
 assert.equal(last('layout')[5],true)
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
Promise.all([run(false),run(true)]).then(()=>console.log('Channel navigation, preview, stale events, preferences and teardown passed'))

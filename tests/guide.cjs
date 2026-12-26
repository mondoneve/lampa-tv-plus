const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const script = fs.readFileSync('app/src/main/assets/channels.js','utf8')
const ctx = { URL, window:{}, enabled:true }
const code = script.slice(script.indexOf('const labels='),script.indexOf('function start(text'))
vm.runInNewContext(code + '\nthis.setup=s=>{all=parse(s);groups=categories();return groups};this.choose=i=>{group=i;return list()};this.put=(k,v)=>guideRows.set(k,v)',ctx)
const stream = c=>'http://127.0.0.1:6878/ace/getstream?id='+c.repeat(40)
const sample = [
 '#EXTM3U',
 '#EXTINF:-1 tvg-chno="52" group-title="UK;Live" tvg-logo="https://example.com/a,b.png" tvg-id="42" x-guide="UK",A, B',
 stream('a'),
 '#EXTINF:-1,Legacy [RU]',stream('b'),
 '#EXTINF:-1 tvg-logo="javascript:alert(1)" group-title="Live",C',stream('c'),
 '#EXTINF:-1,Duplicate',stream('c'),
 '#EXTINF:-1,Invalid','file:///invalid'
].join('\n')
assert.deepEqual([...ctx.setup(sample)],['Все каналы','Избранное','UK','Live','Россия'])
const all=ctx.choose(0)
assert.equal(all.length,3)
assert.equal(ctx.choose(3).length,2)
assert.equal(all[0].name,'A, B')
assert.deepEqual(Array.from(all,d=>d.num),[52,2,3])
assert.equal(ctx.choose(3)[1].num,3)
for(const invalid of ['','0','-1','abc','2.5','10000']){
  assert.equal(ctx.parse(sample.replace('tvg-chno="52"','tvg-chno="'+invalid+'"'))[0].num,1)
}
assert.equal(all[0].image,'https://example.com/a,b.png')
assert.equal(all[2].image,'')
assert.equal(all[1].name,'Legacy')
ctx.put('UK|42',[[0,10,'past'],[10,20,'now'],[20,30,'next']])
assert.equal(ctx.upcoming(all[0],10)[0][2],'now')
assert.equal(ctx.upcoming(all[0],20)[0][2],'next')
ctx.enabled=false
assert.equal(ctx.upcoming(all[0],10).length,0)
console.log('M3U attributes, legacy fallback, multiple groups and listings passed')
ctx.enabled=true
ctx.setup(sample.replace('#EXTM3U','#EXTM3U x-guide-UK="https://example.org/a.xml.gz"'))
assert.equal(ctx.choose(0)[0].source,'https://example.org/a.xml.gz')
ctx.setup(sample.replace('#EXTM3U','#EXTM3U x-tvg-url="https://example.org/feed.xml"').replace(' x-guide="UK"',''))
assert.equal(ctx.choose(0)[0].source,'https://example.org/feed.xml')
let pending, calls=[]
Object.assign(ctx,{document:{hidden:false},closed:false,clearTimeout(){pending=null},
 setTimeout(fn,ms){assert.equal(ms,1200);pending=fn},
 LampaTV:{cachedListings(s){calls.push('cache '+s)},listings(s){calls.push('network '+s)}}})
vm.runInNewContext('chosen=all[0];loadGuide()',ctx)
assert.deepEqual(calls,['cache https://example.org/feed.xml'])
vm.runInNewContext('chosen=all[1];loadGuide()',ctx)
assert.equal(pending,null)
vm.runInNewContext('chosen=all[0];loadGuide()',ctx)
pending()
assert.deepEqual(calls,['cache https://example.org/feed.xml','network https://example.org/feed.xml'])
const hash='f'.repeat(40)
const formats=[
 ['acestream://'+hash,'AceServe','vlc'],
 ['http://127.0.0.1:6878/ace/getstream?infohash='+hash+'&pid=14','AceServe','vlc'],
 ['http://example.org/1.ts','TS','vlc'],
 ['https://example.org/2.m3u8?x=3','HLS','exo'],
 ['https://example.org/manifest.mpd','DASH','exo'],
 ['rtsp://example.org/stream','RTSP','vlc'],
 ['https://example.org/live','HTTP','vlc']
]
for(const [url,kind,engine] of formats){
 const spec=ctx.streamSpec(url,{},'')
 assert.equal(spec.kind,kind)
 assert.equal(ctx.pickEngine('auto',spec),engine)
 for(const manual of ['vlc','exo'])assert.equal(ctx.pickEngine(manual,spec),manual)
}
assert.equal(ctx.streamSpec(formats[1][0],{},'').url,formats[1][0])
assert.equal(ctx.streamSpec('https://example.org/live',{},'hls').kind,'HLS')
for(const url of ['file:///test','javascript:alert(1)','http://127.0.0.1:6878/ace/getstream?id=x','https://a:b@example.org','acestream://xyz']){
 assert.equal(ctx.streamSpec(url,{},''),undefined)
}
const ranked=ctx.parse(['#EXTM3U',...['','10','2','2','bad','0','','-1','1'].flatMap((value,i)=>[
  '#EXTINF:-1 x-channel-id="a" '+(value?'x-channel-priority="'+value+'" ':'')+'tvg-chno="'+(20+i)+'",Name'+i,
  'https://example.org/'+(i===8?1:i)+'.ts'
]),'#EXTINF:-1 x-channel-id="b" x-channel-priority="-10",Other','https://example.org/other.ts'].join('\n'))
assert.equal(ranked.length,2)
assert.equal(ranked[0].name,'Name0')
assert.equal(ranked[0].num,20)
assert.deepEqual(Array.from(ranked[0].streams,s=>s.url),[7,5,1,2,3,0,4,6].map(i=>'https://example.org/'+i+'.ts'))
assert.equal(ranked[0].streams[2].priority,1)
console.log('Source ranking, ties, duplicate URLs and metadata passed')
const qualityList=[[1080,10],[720,20],[null,30],[450,50],[2160,5],[576,null]].map(([h,p],i)=>
  '#EXTINF:-1 x-channel-id="snow" '+(h?'x-channel-height="'+h+'" ':'')+(p?'x-channel-priority="'+p+'"':'')+',Snow\nhttps://example.org/'+i+'.m3u8').join('\n')
for(const low of [true,false]){
 const screen={URL,LampaTV:{belowFullHd:()=>low},window:{}}
 vm.runInNewContext(code,screen)
 const items=screen.parse(qualityList)
 assert.deepEqual(Array.from(items[0].streams,s=>s.height),low?[720,undefined,450,576,2160,1080]:[2160,1080,720,undefined,450,576])
 assert.equal(screen.resolveId(items,'https://example.org/1.m3u8'),'group:snow')
 assert.equal(screen.parse(qualityList.split('\n').slice(0,2).join('\n'))[0].streams.length,1)
}

const ordered = sample.replace('#EXTM3U','#EXTM3U x-favorites="off" x-group-order="Live;Missing;UK;Live"')
assert.deepEqual([...ctx.setup(ordered)],['Все каналы','Live','UK','Россия'])
assert.equal(ctx.choose(1).length,2)
assert.equal(ctx.choose(2)[0].name,'A, B')
assert.equal(ctx.setup(sample)[1],'Избранное')
assert.equal(ctx.choose(1).length,0)

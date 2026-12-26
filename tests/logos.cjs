const assert = require('node:assert/strict')
const fs = require('node:fs'), vm = require('node:vm')
const script=fs.readFileSync('app/src/main/assets/channels.js','utf8')
const disk=new Map(), requests=[], week=7*86400000
let now=1000, offline=false
const db={transaction(name,mode){
  assert.equal(name,'pictures')
  const tx={objectStore(){return {
    get(key){return {result:disk.get(key)}},
    put(entry,key){assert.equal(mode,'readwrite');disk.set(key,entry);return {result:key}}
  }}}
  queueMicrotask(()=>tx.oncomplete())
  return tx
}}
function session(){
  const ctx={closed:false,Date:{now:()=>now},window:{indexedDB:{open(){
    const req={result:db}
    queueMicrotask(()=>req.onsuccess())
    return req
  }}}}
  vm.runInNewContext(script.slice(script.indexOf('const logoWeek='),script.indexOf('function drawLogos()')),ctx)
  ctx.downloadLogo=async url=>{
    requests.push(url)
    if(offline)throw Error('offline')
    return url+'@'+now
  }
  return async url=>{
    const displayed=[]
    await ctx.loadLogo(url,v=>displayed.push(v))
    return displayed
  }
}
async function run(){
 const first=session()
 assert.deepEqual(await first('A'),['A@1000'])
 now++
 const reopened=session()
 assert.deepEqual(await reopened('A'),['A@1000'])
 assert.deepEqual(await reopened('new-channel'),['new-channel@1001'])
 assert.deepEqual(await reopened('replacement'),['replacement@1001'])
 assert.deepEqual(requests,['A','new-channel','replacement'])
 now+=week
 offline=true
 assert.deepEqual(await session()('A'),['A@1000'])
 assert.deepEqual(await session()('uncached'),[null])
 offline=false
 assert.deepEqual(await session()('A'),['A@1000','A@'+now])
 assert.deepEqual(await session()('A'),['A@'+now])
 console.log('Logo cache hits, new URLs, stale refresh and offline fallback passed')
}
run().catch(e=>{console.error(e);process.exitCode=1})

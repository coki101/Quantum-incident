import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {inflateSync} from 'node:zlib';
const assets = ['breach','signal','dossier-agent','dossier-experiment','dossier-breach','dossier-signal','dossier-evolution'];
for (const name of assets) test('native 4K transparent render: '+name, async()=>{
  const png = await readFile(new URL('../public/img/3d/'+name+'.png',import.meta.url));
  assert.deepEqual([...png.subarray(0,8)],[137,80,78,71,13,10,26,10]);
  assert.equal(png.readUInt32BE(16),3840);assert.equal(png.readUInt32BE(20),2160);assert.equal(png[24],8);assert.equal(png[25],3);
  let alpha, palette, idat=[];
  for(let i=8;i+12<=png.length;){const len=png.readUInt32BE(i),type=png.toString('ascii',i+4,i+8),data=png.subarray(i+8,i+8+len);assert.equal(data.length,len);if(type==='tRNS')alpha=data;if(type==='PLTE')palette=data;if(type==='IDAT')idat.push(data);i+=len+12;}
  assert.ok(alpha && alpha[0]===0);assert.ok(palette && palette.length%3===0);
  const raw=inflateSync(Buffer.concat(idat));assert.equal(raw.length,(3840+1)*2160);
  let transparent=0,opaque=0;for(let y=0;y<2160;y++){assert.equal(raw[y*3841],0);for(let x=1;x<=3840;x++){const p=raw[y*3841+x];assert.ok(p<palette.length/3);if(p===0)transparent++;else opaque++;}}
  assert.ok(transparent>0 && opaque>0);
});

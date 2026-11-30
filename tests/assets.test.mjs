import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
const dir=new URL('../public/img/',import.meta.url);
const expected=['agent','portrait','lab','experiment','pattern','breach','signal','network','vault','orbit'];
test('ten original standalone WebP assets with alpha and 3840px long edge',async()=>{
 const names=await readdir(dir);assert.deepEqual(names.sort(),expected.map(n=>n+'.webp').sort());
 for(const n of names){const b=await readFile(new URL(n,dir));assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(b.toString('ascii',12,16),'VP8X');assert.ok(b[20]&16,'Alpha required');assert.equal(Math.max(1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)),3840);}
});
test('all referenced images exist and legacy crops are not used',async()=>{
 const source=(await Promise.all(['index.html','app.js','styles.css'].map(n=>readFile(new URL('../public/'+n,import.meta.url),'utf8')))).join('\n');
 for(const n of expected)assert.ok(source.includes(n+'.webp'),n);
 assert.doesNotMatch(source,/\b(?:orbit|breach|signal)\.svg|\/img\/3d\/|object-fit:\s*cover/);
});

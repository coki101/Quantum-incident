import test from 'node:test';import assert from 'node:assert/strict';import {validMint,safeUrl,choosePair,money,chartPaths,terminalReply} from '../public/core.js';
const mint='So11111111111111111111111111111111111111112';
test('mint validation',()=>{assert.equal(validMint(mint),true);assert.equal(validMint('pending'),false);assert.equal(validMint('1'.repeat(44)),false);});
test('safe URL allowlist',()=>{assert.equal(safeUrl('javascript:alert(1)',['pump.fun']),null);assert.equal(safeUrl('https://pump.fun.evil.example/x',['pump.fun']),null);assert.equal(safeUrl('https://pump.fun/coin/abc',['pump.fun']),'https://pump.fun/coin/abc');});
test('market pair uses correct chain, mint and liquidity',()=>{const a={chainId:'solana',baseToken:{address:mint},priceUsd:'0.01',liquidity:{usd:50}},b={...a,liquidity:{usd:100}};assert.equal(choosePair([a,b,{...b,chainId:'ethereum',liquidity:{usd:500}}],mint),b);assert.equal(choosePair([],mint),null);});
test('no fabricated price',()=>{assert.equal(money(null,true),'—');assert.equal(money('0.001',true),'$0.001');});
test('chart handles empty, flat and normal series',()=>{assert.equal(chartPaths([]).line,'');assert.ok(!chartPaths([{time:1,price:2},{time:2,price:2}]).line.includes('NaN'));assert.ok(chartPaths([{time:1,price:2},{time:2,price:3}]).line.includes('L480'));});
test('terminal commands and unsafe text',()=>{assert.match(terminalReply('/ help').reply,/incident/);assert.equal(terminalReply('clear').reply,'');assert.match(terminalReply('<script>').reply,/Unknown/);});

import test from 'node:test';
import assert from 'node:assert/strict';
import {milliseconds,boundedDelay,flipDelta,rangeFraction} from './motion.mjs';

test('CSS durations support ms and s',()=>{
  assert.equal(milliseconds('185ms'),185);
  assert.equal(milliseconds('0.24s'),240);
  assert.equal(milliseconds('bad',95),95);
});
test('stagger never extends beyond the cap',()=>{
  assert.equal(boundedDelay(0),0);
  assert.equal(boundedDelay(3),135);
  assert.equal(boundedDelay(20),225);
  assert.equal(boundedDelay(-2),0);
});
test('FLIP measures signed translation, ignores stationary or hidden boxes',()=>{
  const box={left:10,top:20,width:100,height:100};
  assert.deepEqual(flipDelta(box,{...box,left:40,top:0}),{x:-30,y:20});
  assert.equal(flipDelta(box,box),null);
  assert.equal(flipDelta(box,{...box,width:0}),null);
  assert.equal(flipDelta(null,box),null);
});
test('slider clamps and handles invalid ranges',()=>{
  assert.equal(rangeFraction(1,0,3),1/3);
  assert.equal(rangeFraction(40,0,3),1);
  assert.equal(rangeFraction(-5,0,3),0);
  assert.equal(rangeFraction(2,3,3),0);
  assert.equal(rangeFraction(NaN,0,3),0);
});

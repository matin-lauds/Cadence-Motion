import test from 'node:test';
import assert from 'node:assert/strict';
import {milliseconds,boundedDelay,flipDelta,rangeFraction,bindRange,bindPanel} from './motion.mjs';

test('CSS durations support ms and s',()=>{
  assert.equal(milliseconds('185ms'),185);
  assert.equal(milliseconds('0.24s'),240);
  assert.equal(milliseconds('.24s'),240);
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
test('range labels follow discrete stops and reset to numeric text for continuous input',()=>{
  const input=Object.assign(new EventTarget(),{
    min:'0.1',max:'0.5',step:'0.1',valueAsNumber:0.3,value:'0.3',
    setAttribute(key,value){this[key]=value;},
    parentElement:{style:{setProperty(key,value){this[key]=value;}}}
  });
  const output={};
  const binding=bindRange(input,output,['Low','Medium','High']);
  assert.equal(output.textContent,'High');
  assert.equal(input['aria-valuetext'],'High');
  input.step='any';
  input.dispatchEvent(new Event('input'));
  assert.equal(output.textContent,'0.3');
  binding.destroy();
  input.value='0.4';
  input.dispatchEvent(new Event('input'));
  assert.equal(output.textContent,'0.3');
});
test('external cancellation settles a disclosure, superseded exits do not',async t=>{
  const media=new EventTarget();
  globalThis.window={matchMedia:()=>media};
  globalThis.document=new EventTarget();
  globalThis.getComputedStyle=()=>({getPropertyValue:()=>''});
  t.after(()=>{
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.getComputedStyle;
  });
  let current;
  const trigger=Object.assign(new EventTarget(),{setAttribute(key,value){this[key]=value;}});
  const panel={hidden:false,contains:()=>false,animate(){
    let cancel;
    const finished=new Promise((_,reject)=>{cancel=reject;});
    return current={finished,cancel};
  }};
  const binding=bindPanel(trigger,panel);
  binding.set(false);
  binding.set(true);
  await Promise.resolve();
  assert.equal(panel.hidden,false);
  assert.equal(panel.inert,false);
  binding.set(false);
  current.cancel();
  await Promise.resolve();
  assert.equal(panel.hidden,true);
  assert.equal(panel.inert,true);
  assert.equal(trigger['aria-expanded'],'false');
  binding.destroy();
});

import {describe,it,expect} from 'vitest';import {trace} from './twoSum';
describe('Two Sum',()=>{for(const mode of ['brute','optimized'] as const){it(mode+' handles duplicates',()=>expect(trace({nums:[3,3],target:6},mode).at(-1)?.result).toEqual([0,1]));it(mode+' handles missing pair',()=>expect(trace({nums:[1,2],target:9},mode).at(-1)?.result).toBeNull());it(mode+' rejects invalid input',()=>expect(()=>trace({nums:[1],target:2},mode)).toThrow());it(mode+' is deterministic',()=>expect(trace({nums:[-2,4,8],target:6},mode)).toEqual(trace({nums:[-2,4,8],target:6},mode)));}});
import {buildTimeline,validateTimeline} from './twoSum';
import {clampStep} from './playback';
it('rejects forged indices and code lines',()=>{const t=buildTimeline({nums:[1,2,3],target:9},'brute');expect(()=>validateTimeline({...t,events:t.events.map((e,i)=>i?e:{...e,line:99})})).toThrow();expect(()=>validateTimeline({...t,events:t.events.map((e,i)=>i?e:{...e,operation:{type:'compare',structure:'nums',i:0,j:99}})})).toThrow()});
it('counts full scan and duplicate overwrite',()=>{const input={nums:[1,1,2,3],target:99};expect(trace(input,'brute').at(-1)?.checks).toBe(6);const f=trace(input,'optimized').at(-1)!;expect([f.lookups,f.writes,f.peak]).toEqual([4,4,3])});
it('clamps playback bounds',()=>{expect(clampStep(-1,5)).toBe(0);expect(clampStep(8,5)).toBe(4)});
it('rejects truncated trace',()=>{const t=buildTimeline({nums:[1,2],target:3},'optimized');expect(()=>validateTimeline({...t,events:t.events.slice(0,-1)})).toThrow()});

import {describe,it,expect} from 'vitest';
import {registry,twoSumDefinition,execute} from './index';
import {ArrayScene,createRegistry} from './contracts';
import {trace} from '../twoSum';
describe('algorithm registry',()=>{
 it('resolves Two Sum and searches metadata',()=>{expect(registry.get('two-sum')).toBe(twoSumDefinition);expect(registry.search('HASH map')).toEqual([twoSumDefinition]);expect(registry.search('unknown')).toEqual([]);expect(registry.get('unknown')).toBeUndefined();});
 it('rejects duplicate IDs',()=>expect(()=>createRegistry([twoSumDefinition,twoSumDefinition])).toThrow());
 for(const mode of ['brute','optimized'] as const)it('preserves '+mode+' frames',()=>{for(const input of [{nums:[3,3],target:6},{nums:[1,2],target:9},{nums:[-2,4,8],target:6}])expect(execute(twoSumDefinition,input,mode).frames).toEqual(trace(input,mode));});
 it('rejects invalid input',()=>expect(()=>execute(twoSumDefinition,{nums:[1],target:2},'brute')).toThrow());
 it('projects validated scenes',()=>{const {input,frames}=execute(twoSumDefinition,{nums:[3,3],target:6},'optimized');expect(twoSumDefinition.scene(input,frames.at(-1)!).highlighted).toEqual([0,1]);expect(()=>ArrayScene.parse({kind:'array',values:[1],active:[1],highlighted:[],entries:[]})).toThrow();});
 it('rejects forged timelines through adapter',()=>{const t=twoSumDefinition.build({nums:[3,3],target:6},'brute');expect(()=>twoSumDefinition.validate({...t,events:[]})).toThrow();});
 it('supports a different input and frame type',()=>{const fixture={id:'fixture',title:'Fixture',pattern:'Test',keywords:[],initialInput:()=>1,parseInput:(x:unknown)=>Number(x),code:{brute:['return n'],optimized:['return n']},build:(n:number)=>({n}),validate:(x:unknown)=>x as {n:number},replay:(t:{n:number})=>[String(t.n)],scene:(_:number,f:string)=>f};expect(execute(fixture,2,'brute').frames).toEqual(['2']);expect(createRegistry([twoSumDefinition,fixture]).list()).toHaveLength(2);});
});

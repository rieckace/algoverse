import {Input,code,buildTimeline,validateTimeline,replay,type Frame} from '../twoSum';
import {ArrayScene,type AlgorithmDefinition} from './contracts';
type InputType=ReturnType<typeof Input.parse>;
type Timeline=ReturnType<typeof buildTimeline>;
export const twoSumDefinition:AlgorithmDefinition<InputType,Timeline,Frame,ArrayScene>={
 id:'two-sum',title:'Two Sum',pattern:'Arrays · Hash map',keywords:['hashing','complement','pair sum','easy'],
 initialInput:()=>({nums:[3,8,4,7,2,9],target:11}),parseInput:raw=>Input.parse(raw),code,
 build:buildTimeline,validate:validateTimeline,replay,
 scene:(input,frame)=>ArrayScene.parse({kind:'array',values:input.nums,active:frame.active,highlighted:frame.result??[],entries:frame.entries})
};

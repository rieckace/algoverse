import {z} from 'zod';
export const Approach = z.enum(['brute','optimized']);
export type Approach = z.infer<typeof Approach>;
const Cell=z.union([z.number().finite(),z.string().max(60)]);
export const ArrayScene = z.object({kind:z.literal('array'),values:z.array(Cell),active:z.array(z.number().int().nonnegative()),highlighted:z.array(z.number().int().nonnegative()),entries:z.array(z.tuple([Cell,z.number().finite()]))}).strict().superRefine((s,ctx)=>{for(const i of [...s.active,...s.highlighted])if(i>=s.values.length)ctx.addIssue({code:z.ZodIssueCode.custom,message:'Scene index out of bounds'});});
export type ArrayScene = z.infer<typeof ArrayScene>;
export interface AlgorithmDefinition<I,T,F,S> {
 readonly id:string; readonly title:string; readonly pattern:string; readonly keywords:readonly string[];
 readonly initialInput:()=>I; readonly parseInput:(raw:unknown)=>I;
 readonly code:Readonly<Record<Approach,readonly string[]>>;
 readonly build:(input:I,mode:Approach)=>T;
 readonly validate:(raw:unknown)=>T;
 readonly replay:(timeline:T)=>readonly F[];
 readonly scene:(input:I,frame:F)=>S;
}
export function execute<I,T,F,S>(definition:AlgorithmDefinition<I,T,F,S>,raw:unknown,mode:Approach){const input=definition.parseInput(raw);const timeline=definition.validate(definition.build(input,Approach.parse(mode)));const frames=definition.replay(timeline);if(!frames.length)throw Error('Empty simulation');return {input,timeline,frames};}
export interface ProblemMetadata {readonly id:string;readonly title:string;readonly pattern:string;readonly keywords:readonly string[]}
export function createRegistry<const D extends readonly ProblemMetadata[]>(definitions:D){const byId=new Map<string,D[number]>();for(const d of definitions){if(!d.id.trim()||byId.has(d.id))throw Error('Invalid or duplicate problem ID');byId.set(d.id,d);}return {list:()=>[...byId.values()],get:(id:string)=>byId.get(id),search:(query:string)=>{const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);return [...byId.values()].filter(d=>terms.every(t=>[d.title,d.pattern,...d.keywords].join(' ').toLowerCase().includes(t)));}};}

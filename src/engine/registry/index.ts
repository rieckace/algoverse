import {createRegistry} from './contracts';
import {twoSumDefinition} from './twoSumDefinition';
export const registry=createRegistry([twoSumDefinition] as const);
export {twoSumDefinition};
export {execute} from './contracts';

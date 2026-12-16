import {createRegistry} from './contracts';
import {twoSumDefinition} from './twoSumDefinition';
import {practiceDefinitions} from './practice';
export const registry=createRegistry([twoSumDefinition,...practiceDefinitions] as const);
export {twoSumDefinition};
export {execute} from './contracts';

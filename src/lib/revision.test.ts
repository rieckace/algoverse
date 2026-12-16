import {expect,it} from 'vitest';
import {complete,reviewFor,schedule} from './revision';
it('tracks independent problem completions',()=>{const r=complete(complete(undefined,'two-sum'),'valid-anagram');expect(reviewFor(r,'two-sum').attempts).toBe(1);expect(reviewFor(r,'valid-anagram').attempts).toBe(1);expect(reviewFor(r,'valid-palindrome').attempts).toBe(0)});
it('schedules independent reviews without losing attempts',()=>{const r=schedule(complete(undefined,'two-sum'),'two-sum','Good',4320,1000);expect(r['two-sum']).toEqual({attempts:1,rating:'Good',reviewAt:259201000});expect(reviewFor(r,'valid-anagram').reviewAt).toBe(0)});

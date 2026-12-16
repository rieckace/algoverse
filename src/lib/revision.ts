export type Review = { attempts:number; rating:string; reviewAt:number };
export const emptyReview = ():Review => ({attempts:0,rating:'',reviewAt:0});
export function reviewFor(reviews:Record<string,Review>|undefined,id:string):Review {return reviews?.[id]??emptyReview()}
export function complete(reviews:Record<string,Review>|undefined,id:string){const r=reviewFor(reviews,id);return {...reviews,[id]:{...r,attempts:r.attempts+1}}}
export function schedule(reviews:Record<string,Review>|undefined,id:string,rating:string,minutes:number,now:number){return {...reviews,[id]:{...reviewFor(reviews,id),rating,reviewAt:now+minutes*60000}}}

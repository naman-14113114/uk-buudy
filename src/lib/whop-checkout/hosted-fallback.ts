import { isStorePlan } from "../checkout";
import type {LinkInputs} from './order';
// Whop's hosted checkout ignored a quantity=2 query during verification.
// Offer this escape hatch only when its verified single-item order is exact.
export function hostedFallbackUrl(lines:readonly {planId:string;quantity:number}[],codes:LinkInputs):string|null{
 const line=lines[0];
 if(lines.length!==1||!line||line.quantity!==1||!isStorePlan(line.planId))return null;
 const url=new URL('https://whop.com/checkout/'+line.planId);
 if(codes.promoCode)url.searchParams.set('promoCode',codes.promoCode);
 if(codes.affiliateCode)url.searchParams.set('a',codes.affiliateCode);
 return url.toString();
}

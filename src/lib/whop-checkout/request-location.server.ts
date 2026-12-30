import { getRequestHeader } from "./request-context.server";
import { buyerCountryOf } from "./countries";
import { buyerIpOf } from "./public-ip";

let whopHosted: boolean | undefined;
function onWhopHosting() {
  whopHosted ??= Boolean(process.env.APP_ID && process.env.BUILD_ID);
  return whopHosted;
}
export function buyerIp() {
  return buyerIpOf(getRequestHeader("cf-connecting-ip"),onWhopHosting());
}
export function buyerCountry() {
  return buyerCountryOf(getRequestHeader("cf-ipcountry"),onWhopHosting());
}

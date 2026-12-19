import now from "../content/now.json";
import type { NowPageData } from "./now-types";

export async function getNowPageData(): Promise<NowPageData> {
  return now;
}

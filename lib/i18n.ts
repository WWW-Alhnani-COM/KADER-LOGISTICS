import { cookies } from "next/headers";
import type { Locale } from "@/lib/messages";
export { t, localizeService, type Locale } from "@/lib/messages";

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  return store.get("nawqil-locale")?.value === "en" ? "en" : "ar";
}

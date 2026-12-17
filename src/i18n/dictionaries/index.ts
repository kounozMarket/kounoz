import { ar } from "./ar";
import { fr, type Dictionary } from "./fr";
import type { Locale } from "@/i18n/config";

export type { Dictionary };

/** Both dictionaries (server side). Client components get theirs through <I18nProvider>. */
export const dictionaries: Record<Locale, Dictionary> = { fr, ar };

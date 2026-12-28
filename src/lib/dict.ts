import type { dictionaries } from "./i18n";

export type Dict = (typeof dictionaries)["ar"];
export type WorkDict = Dict["work"];
export type ContactDict = Dict["contact"] & { contactTitle: string; contactIntro: string };
export type HeroDict = Dict["hero"];

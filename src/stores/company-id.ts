import { persistentAtom } from "@nanostores/persistent";

export const $companyId = persistentAtom<string>("company", "");

export const setCompanytId = (id: string) => $companyId.set(id);

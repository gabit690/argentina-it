import { atom } from "nanostores";

export const $companyId = atom<string | null>(null);

export const setCompanytId = (id: string | null) => $companyId.set(id);

import { atom } from "nanostores";

export const $focusCompany = atom<boolean>(false);

export const toggleFocusCompany = () => $focusCompany.set(!$focusCompany.get());

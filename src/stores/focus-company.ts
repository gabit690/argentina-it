import { persistentBoolean } from "@nanostores/persistent";

export const $focusCompany = persistentBoolean("focusCompany", false);

export const toggleFocusCompany = () => $focusCompany.set(!$focusCompany.get());

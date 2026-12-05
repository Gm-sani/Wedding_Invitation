/** true for values still written as "[placeholder]" in the config files. */
export const isPlaceholder = (s) => typeof s !== "string" || !s.trim() || s.trim().startsWith("[");

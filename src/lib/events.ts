// Open a project or the Cmd + K menu from anywhere
const OPEN_PROJECT = "portfolio:open-project";

export const openProject = (id: string) => {
  window.dispatchEvent(new CustomEvent<string>(OPEN_PROJECT, { detail: id }));
};

export const onOpenProject = (fn: (id: string) => void) => {
  const handler = (e: Event) => fn((e as CustomEvent<string>).detail);
  window.addEventListener(OPEN_PROJECT, handler);
  return () => window.removeEventListener(OPEN_PROJECT, handler);
};

const OPEN_PALETTE = "portfolio:open-palette";

export const openPalette = () => {
  window.dispatchEvent(new Event(OPEN_PALETTE));
};

export const onOpenPalette = (fn: () => void) => {
  window.addEventListener(OPEN_PALETTE, fn);
  return () => window.removeEventListener(OPEN_PALETTE, fn);
};

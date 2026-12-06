// Tiny cross-component events, so the hero shot and the ⌘K palette can open a project.
const OPEN_PROJECT = "portfolio:open-project";

export function openProject(id: string) {
  window.dispatchEvent(new CustomEvent<string>(OPEN_PROJECT, { detail: id }));
}

export function onOpenProject(fn: (id: string) => void) {
  const handler = (e: Event) => fn((e as CustomEvent<string>).detail);
  window.addEventListener(OPEN_PROJECT, handler);
  return () => window.removeEventListener(OPEN_PROJECT, handler);
}

const OPEN_PALETTE = "portfolio:open-palette";

export function openPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE));
}

export function onOpenPalette(fn: () => void) {
  window.addEventListener(OPEN_PALETTE, fn);
  return () => window.removeEventListener(OPEN_PALETTE, fn);
}

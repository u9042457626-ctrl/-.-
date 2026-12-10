declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ym?: (...args: any[]) => void;
  }
}

const COUNTER_ID = 114891582;

export function ymHit(url: string, title?: string, referer?: string) {
  if (typeof window.ym === "function") {
    window.ym(COUNTER_ID, "hit", url, { title, ...(referer ? { referer } : {}) });
  }
}

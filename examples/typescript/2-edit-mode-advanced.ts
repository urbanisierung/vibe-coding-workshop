// Edit Mode Advanced (TypeScript)
// Instruction Target:
// "Refactor this data-fetch module: replace Promise constructor anti-patterns with async/await; add a retry helper with exponential backoff (max 3 attempts); surface a typed error union. Keep public API intact."
// Current issues: manual Promise construction, duplicated fetch logic, no retries, loosely typed errors.

export type FetchResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: Error };

// Simulated fetch function (would wrap global fetch in real project)
function httpGet(url: string, cb: (err: any, data?: any) => void) {
  // Simulate async
  setTimeout(() => {
    if (Math.random() < 0.2) {
      cb(new Error("Random failure"));
    } else {
      cb(null, { url, payload: { value: Math.random() } });
    }
  }, 10);
}

export function fetchData(url: string): Promise<FetchResult<any>> {
  // to refactor
  return new Promise((resolve) => {
    httpGet(url, (err, data) => {
      if (err) {
        resolve({ ok: false, error: err });
      } else {
        resolve({ ok: true, data });
      }
    });
  });
}

export function fetchAll(urls: string[]): Promise<FetchResult<any>[]> {
  // to refactor
  return Promise.all(urls.map((u) => fetchData(u)));
}

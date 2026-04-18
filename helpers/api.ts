// helpers/api.ts

/**
 * Poll predicate until true or timeout elapses.
 * Use for eventually-consistent UI state — never replace with waitForTimeout.
 */
export async function waitForCondition(
  fn: () => Promise<boolean>,
  { timeout = 5000, interval = 200 } = {}
): Promise<void> {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    if (await fn()) return;
    await new Promise((r) => setTimeout(r, interval));
  }
  throw new Error(`Condition not satisfied within ${timeout}ms`);
}

/**
 * Pick a random element from an array.
 */
export function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

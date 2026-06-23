export type GoResult<T, E = Error> = readonly [T, null] | readonly [null, E];

/**
 * Executes a sync or async function and returns a Go-style [data, error] tuple.
 */
export function catchToResult<T, Args extends any[], E = Error>(
  fn: (...args: Args) => T,
  ...args: Args
): T extends Promise<infer U> ? Promise<GoResult<U, E>> : GoResult<T, E> {
  try {
    const result = fn(...args);

    // Check if the result is a Promise (Async)
    if (result instanceof Promise) {
      return result
        .then((data) => [data, null] as const)
        .catch((error) => [null, error as E] as const) as any;
    }

    // If it's synchronous
    return [result, null] as const as any;
  } catch (error) {
    return [null, error as E] as const as any;
  }
}

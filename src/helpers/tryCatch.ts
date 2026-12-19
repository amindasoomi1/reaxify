export function tryCatch<T, E extends Error>(
  fn: () => T,
): [T, null] | [null, E] {
  try {
    const result = fn();
    return [result, null] as const;
  } catch (error) {
    return [null, error as E] as const;
  }
}

export async function tryCatchAsync<T, E extends Error>(
  fn: () => Promise<T>,
): Promise<[T, null] | [null, E]> {
  try {
    const result = await fn();
    return [result, null] as const;
  } catch (error: unknown) {
    return [null, error as E] as const;
  }
}

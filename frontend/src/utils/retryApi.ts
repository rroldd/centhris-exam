/**
 * Retries a given async function up to `maxAttempts` times.
 * Waits `delayMs` milliseconds between each attempt.
 */
export async function retryApi<T>(
  fn: () => Promise<T>,
  maxAttempts = 3,
  delayMs = 800,
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      console.log(
        `[retryApi] Attempt ${attempt} failed. Retrying in ${delayMs}ms...`,
      );

      const isLastAttempt = attempt === maxAttempts;
      if (isLastAttempt) break;

      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  throw lastError;
}

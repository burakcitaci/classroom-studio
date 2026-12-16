export class ApplicationError extends Error {
  constructor(
    readonly kind: 'invalid' | 'missing' | 'conflict' | 'unavailable',
    message: string,
    readonly details?: object,
  ) {
    super(message);
  }
}

export class ProviderError extends Error {}

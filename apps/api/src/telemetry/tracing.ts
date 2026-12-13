import { context, SpanStatusCode, trace, type Context, type Span, type SpanOptions } from '@opentelemetry/api';

export function createTracer(scope: string) {
  return {
    start(name: string, options: SpanOptions = {}, parent: Context = context.active()) {
      return trace.getTracer(scope).startSpan(name, options, parent);
    },

    async run<T>(
      name: string,
      operation: (span: Span) => T | Promise<T>,
      options: SpanOptions = {},
      parent: Context = context.active(),
    ): Promise<T> {
      return trace.getTracer(scope).startActiveSpan(name, options, parent, async (span) => {
        try {
          return await operation(span);
        } catch (error) {
          // Exceptions can contain document content or credentials. Record the status only.
          span.setStatus({ code: SpanStatusCode.ERROR });
          throw error;
        } finally {
          span.end();
        }
      });
    },
  };
}

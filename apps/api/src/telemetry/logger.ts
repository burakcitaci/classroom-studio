import { context, type Attributes } from '@opentelemetry/api';
import { logs, SeverityNumber } from '@opentelemetry/api-logs';

const severity = {
  debug: SeverityNumber.DEBUG,
  info: SeverityNumber.INFO,
  warn: SeverityNumber.WARN,
  error: SeverityNumber.ERROR,
};

export function createLogger(scope: string, { consoleOutput = true } = {}) {
  function write(level: keyof typeof severity, message: string, attributes?: Attributes) {
    if (consoleOutput) console[level](message);
    logs.getLogger(scope).emit({
      body: message,
      severityNumber: severity[level],
      severityText: level.toUpperCase(),
      attributes,
      context: context.active(),
    });
  }

  return {
    debug: (message: string, attributes?: Attributes) => write('debug', message, attributes),
    info: (message: string, attributes?: Attributes) => write('info', message, attributes),
    warn: (message: string, attributes?: Attributes) => write('warn', message, attributes),
    error: (message: string, attributes?: Attributes) => write('error', message, attributes),
  };
}

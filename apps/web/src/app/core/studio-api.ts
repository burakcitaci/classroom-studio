import { ui } from './i18n/ui-messages';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, fromEvent, takeUntil } from 'rxjs';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

interface RequestOptions {
  method?: string;
  body?: unknown;
  key?: string;
  signal?: AbortSignal;
}

@Injectable({ providedIn: 'root' })
export class StudioApi {
  private readonly http = inject(HttpClient);

  printHtml(path: string): Promise<string> {
    return firstValueFrom(this.http.get('/api' + path, { responseType: 'text' }));
  }

  async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    try {
      if (options.signal?.aborted) throw new DOMException('The request was canceled.', 'AbortError');
      const request = this.http.request<T>(options.method ?? 'GET', '/api' + path, {
        body: options.body,
        headers: options.key ? { 'Idempotency-Key': options.key } : undefined,
      });
      return await firstValueFrom(
        options.signal ? request.pipe(takeUntil(fromEvent(options.signal, 'abort'))) : request,
      );
    } catch (error) {
      if (options.signal?.aborted) throw new DOMException('The request was canceled.', 'AbortError');
      if (error instanceof HttpErrorResponse) {
        const message =
          typeof error.error?.message === 'string'
            ? error.error.message
            : $localize`:@@ui_d017fd0e6715:The request could not be completed.`;
        throw new ApiError(ui(message), error.status);
      }
      throw error;
    }
  }
}

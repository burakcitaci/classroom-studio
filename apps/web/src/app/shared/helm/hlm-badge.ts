import { Directive, input } from '@angular/core';

@Directive({ selector: 'span[hlmBadge]', host: { 'data-slot': 'badge', '[attr.data-variant]': 'variant()' } })
export class HlmBadge {
  readonly variant = input<'neutral' | 'success' | 'warning' | 'destructive' | 'info'>('neutral');
}

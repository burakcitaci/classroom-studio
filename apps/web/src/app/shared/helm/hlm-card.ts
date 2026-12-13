import { Directive } from '@angular/core';

@Directive({
  selector: '[hlmCard]',
  host: { class: 'panel', 'data-slot': 'card' },
})
export class HlmCard {}

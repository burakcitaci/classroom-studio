import { Directive, input } from '@angular/core';
import { BrnButton } from '@spartan-ng/brain/button';

@Directive({
  selector: 'button[hlmBtn]',
  hostDirectives: [{ directive: BrnButton, inputs: ['disabled'] }],
  host: { 'data-slot': 'button', '[attr.data-variant]': 'variant()', '[attr.data-size]': 'size()' },
})
export class HlmButton {
  readonly variant = input<'default' | 'outline' | 'ghost' | 'destructive'>('default');
  readonly size = input<'default' | 'sm' | 'lg' | 'icon'>('default');
}

import { Directive, input } from '@angular/core';
import { BrnButton } from '@spartan-ng/brain/button';

@Directive({
  selector: 'button[hlmBtn]',
  hostDirectives: [{ directive: BrnButton, inputs: ['disabled'] }],
  host: {
    '[class]': "variant() === 'workflow' ? 'bg-(--info-ink)! border-(--info-ink)! text-primary-foreground! hover:brightness-90' : ''",
    'data-slot': 'button',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[class.link-button]': "variant() === 'link'",
  },
})
export class HlmButton {
  readonly variant = input<'workflow' | 'default' | 'outline' | 'ghost' | 'destructive' | 'link'>('default');
  readonly size = input<'default' | 'sm' | 'lg' | 'icon'>('default');
}

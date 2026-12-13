import { Directive } from '@angular/core';
import { BrnField } from '@spartan-ng/brain/field';
import { BrnInput } from '@spartan-ng/brain/input';
import { BrnTextarea } from '@spartan-ng/brain/textarea';

@Directive({ selector: 'label[hlmField]', hostDirectives: [BrnField], host: { 'data-slot': 'field' } })
export class HlmField {}

@Directive({
  selector: 'input[hlmInput]',
  hostDirectives: [{ directive: BrnInput, inputs: ['id', 'forceInvalid'] }],
  host: { 'data-slot': 'input' },
})
export class HlmInput {}

@Directive({
  selector: 'textarea[hlmTextarea]',
  hostDirectives: [{ directive: BrnTextarea, inputs: ['id', 'forceInvalid'] }],
  host: { 'data-slot': 'textarea' },
})
export class HlmTextarea {}

@Directive({ selector: 'select[hlmNativeSelect]', host: { 'data-slot': 'native-select' } })
export class HlmNativeSelect {}

@Directive({ selector: 'input[hlmCheckbox]', host: { 'data-slot': 'checkbox' } })
export class HlmCheckbox {}

@Directive({ selector: 'input[hlmRadio]', host: { 'data-slot': 'radio' } })
export class HlmRadio {}

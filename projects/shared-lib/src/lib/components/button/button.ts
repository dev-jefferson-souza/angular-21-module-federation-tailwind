import { CommonModule } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

type ButtonVariant = undefined | 'outlined' | 'text';
type HtmlButtonType = 'button' | 'submit' | 'reset';
type ButtonSeverity = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'small' | undefined | 'large';

@Component({
  selector: 'lib-button',
  imports: [CommonModule, ButtonModule, TooltipModule],
  template: `
    <p-button
      (onClick)="clicked.emit($event)"
      styleClass="w-full"
      class="w-full"
      [type]="htmlType()"
      [disabled]="disabled()"
      [label]="label()"
      [icon]="icon()"
      [raised]="raised()"
      [link]="link()"
      [rounded]="computedRounded()"
      [text]="computedText()"
      [variant]="computedVariant()"
      [severity]="severity()"
      [size]="size()"
      [pTooltip]="disabled() ? undefined : tooltip()"
      [tooltipPosition]="tooltipPosition()"
    />
  `,
  styles: [
    `
      :host {
        display: flex;
        width: fit-content;
      }
    `,
  ],
})
export class Button {
  label = input<string | undefined>();
  tooltip = input<string | undefined>();
  tooltipPosition = input<'right' | 'left' | 'top' | 'bottom'>('bottom');
  variant = input<ButtonVariant>();

  icon = input<string | undefined>();
  size = input<ButtonSize>();
  raised = input<boolean>(false);
  rounded = input<boolean | undefined>(undefined);
  text = input<boolean | undefined>(undefined);
  link = input<boolean | undefined>(undefined);
  severity = input<ButtonSeverity>();

  htmlType = input<HtmlButtonType>('button');
  disabled = input<boolean>(false);

  clicked = output<Event>();

  computedVariant = computed<ButtonVariant>(() => {
    if (this.variant()) {
      return this.variant();
    }

    const labelExists = !!this.label();
    const iconExists = !!this.icon();
    const textButton = this.text() === true;

    if (!labelExists && iconExists && textButton) {
      return 'text';
    }

    return undefined;
  });

  computedText = computed(() => {
    if (typeof this.text() === 'boolean') {
      return this.text();
    }
    return this.icon() && !this.label();
  });

  computedRounded = computed(() => {
    if (typeof this.rounded() === 'boolean') {
      return this.rounded();
    }
    return this.icon() && !this.label();
  });
}

import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'lib-button',
  standalone: true,
  imports: [],
  templateUrl: './button.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Button {
  readonly label = input.required<string>();
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false);
  readonly variant = input<'primary' | 'secondary'>('primary');
  readonly clicked = output<MouseEvent>();

  readonly buttonClass = computed(() => {
    const base =
      'inline-flex items-center rounded-lg px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

    if (this.variant() === 'secondary') {
      return `${base} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-300`;
    }

    return `${base} bg-sky-700 text-white hover:bg-sky-800 focus:ring-sky-300`;
  });

  onClick(event: MouseEvent): void {
    this.clicked.emit(event);
  }
}

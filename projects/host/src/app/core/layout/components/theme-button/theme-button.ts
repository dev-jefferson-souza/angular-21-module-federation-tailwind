import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Button } from '@shared/components';
import { Theme } from '@shared/models';
import { ThemeService } from '@shared/services';

import { MenuModule } from 'primeng/menu';

@Component({
  selector: 'cws-theme-button',
  standalone: true,
  imports: [CommonModule, Button, MenuModule],
  template: `
    <lib-button
      #themeButton
      [icon]="currentIcon()"
      tooltip="Alterar tema"
      tooltipPosition="left"
      (clicked)="menu.toggle($event)"
    />
    <p-menu #menu [model]="menuItems()" [popup]="true" appendTo="body" />
  `,
})
export class ThemeButton {
  readonly themeService = inject(ThemeService);
  readonly themes = this.themeService.themes;

  currentIcon = computed(() => this.getCurrentIcon(this.themeService.theme()));
  menuItems = computed(() => this.getMenuItems(this.themeService.theme()));

  private getCurrentIcon(currentTheme: Theme) {
    const icons = {
      dark: 'bi bi-moon',
      light: 'bi bi-sun !text-xl',
      system: 'bi bi-palette',
    };

    return icons[currentTheme];
  }

  private getMenuItems(currentTheme: Theme) {
    return [
      {
        label: 'Tema',
        items: [
          {
            label: 'Claro',
            icon: 'bi bi-sun !text-xl',
            disabled: currentTheme === 'light',
            command: () => this.themeService.applyTheme('light'),
          },
          {
            label: 'Escuro',
            icon: 'bi bi-moon',
            disabled: currentTheme === 'dark',
            command: () => this.themeService.applyTheme('dark'),
          },
          {
            label: 'Sistema',
            icon: 'bi bi-palette',
            disabled: currentTheme === 'system',
            command: () => this.themeService.applyTheme('system'),
          },
        ],
      },
    ];
  }
}

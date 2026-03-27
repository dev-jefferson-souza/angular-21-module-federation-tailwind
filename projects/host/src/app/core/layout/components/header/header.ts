import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeButton } from '../theme-button/theme-button';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, ThemeButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div
        class="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
      >
        <a
          class="text-base font-semibold tracking-tight text-slate-900 transition-colors hover:text-sky-700"
          routerLink="/"
        >
          Shell Host
        </a>

        <div class="flex items-center gap-3">
          <cws-theme-button />

          <nav aria-label="Navegacao principal" class="flex items-center gap-2">
            <a
              class="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
              routerLink="/"
              routerLinkActive="border-sky-200 bg-sky-100 text-sky-800"
              [routerLinkActiveOptions]="{ exact: true }"
            >
              Home
            </a>
            <a
              class="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
              routerLink="/dashboard"
              routerLinkActive="border-sky-200 bg-sky-100 text-sky-800"
            >
              Dashboard Remote
            </a>
            <a
              class="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
              routerLink="/form"
              routerLinkActive="border-sky-200 bg-sky-100 text-sky-800"
            >
              Form Remote
            </a>
          </nav>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {}

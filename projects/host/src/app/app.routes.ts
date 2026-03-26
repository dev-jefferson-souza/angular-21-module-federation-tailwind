import { loadRemoteModule } from '@angular-architects/module-federation';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout';

@Component({
  selector: 'app-remote-load-error',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
      <h2 class="text-xl font-semibold">Nao foi possivel carregar o dashboard</h2>
      <p class="mt-2 text-sm text-amber-800">
        Verifique se o remote dashboard esta ativo em http://localhost:4201.
      </p>
    </section>
  `,
})
export class RemoteLoadErrorComponent {}

@Component({
  selector: 'app-remote-load-error-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
      <h2 class="text-xl font-semibold">Nao foi possivel carregar o form</h2>
      <p class="mt-2 text-sm text-amber-800">
        Verifique se o remote form esta ativo em http://localhost:4202.
      </p>
    </section>
  `,
})
export class RemoteLoadErrorFormComponent {}

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/home/home').then((m) => m.HomeComponent),
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          loadRemoteModule({
            type: 'module',
            remoteEntry: 'http://localhost:4201/remoteEntry.js',
            exposedModule: './Component',
          })
            .then((m) => m.App)
            .catch(() => RemoteLoadErrorComponent),
      },
      {
        path: 'form',
        loadComponent: () =>
          loadRemoteModule({
            type: 'module',
            remoteEntry: 'http://localhost:4202/remoteEntry.js',
            exposedModule: './Component',
          })
            .then((m) => m.App)
            .catch(() => RemoteLoadErrorFormComponent),
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];

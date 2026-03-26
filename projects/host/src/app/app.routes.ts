import { loadRemoteModule, LoadRemoteModuleOptions } from '@angular-architects/module-federation';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout';

@Component({
  selector: 'app-remote-load-error',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
      <h2 class="text-xl font-semibold">Nao foi possivel carregar a rota: {{ url }}</h2>
      <p class="mt-2 text-sm text-amber-800">
        Verifique se o remote dashboard esta ativo e configurado no manifesto.
      </p>
    </section>
  `,
})
export class RemoteLoadErrorComponent {
  router = inject(Router);
  url = this.router.url;
}

function loadRemoteComponent(options: { remote: string; exposed: string }) {
  const module: LoadRemoteModuleOptions = {
    type: 'manifest',
    remoteName: options.remote,
    exposedModule: options.exposed,
  };

  return () =>
    loadRemoteModule(module)
      .then((m) => m.App)
      .catch(() => RemoteLoadErrorComponent);
}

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
        loadComponent: loadRemoteComponent({ remote: 'dashboard', exposed: './Component' }),
      },
      {
        path: 'form',
        loadComponent: loadRemoteComponent({ remote: 'form', exposed: './Component' }),
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];

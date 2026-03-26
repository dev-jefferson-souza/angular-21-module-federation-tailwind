import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Button } from '@shared/components';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button],
  template: `
    <section class="space-y-6">
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">POC Angular 21</p>
        <h1 class="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Shell com Module Federation
        </h1>
        <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          Esta shell hospeda a navegacao principal e carrega os microfrontends de dashboard e form
          sob demanda. A ideia e manter uma experiencia clean e consistente entre host e remotes.
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-2">
        <article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 class="text-base font-semibold text-slate-900">Fluxo da POC</h2>
          <p class="mt-2 text-sm text-slate-600">
            Use a navegacao no topo para abrir as rotas de dashboard e form, validando o
            carregamento dos remoteEntry em tempo de execucao.
          </p>
        </article>
        <article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 class="text-base font-semibold text-slate-900">Tailwind Integrado</h2>
          <p class="mt-2 text-sm text-slate-600">
            O layout desta shell e estilizado com utilitarios Tailwind em abordagem light, mantendo
            a base arquitetural da versao sem Tailwind.
          </p>
        </article>
      </div>

      <div>
        <lib-button label="Abrir dashboard" />
      </div>
    </section>
  `,
})
export class HomeComponent {}

import {
  computed,
  DestroyRef,
  effect,
  Injectable,
  Renderer2,
  RendererFactory2,
  signal,
} from '@angular/core';
import { Theme } from '../models/theme';

const LOCAL_STORAGE_COLOR_SCHEME = 'COLOR_SCHEME';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly #renderer: Renderer2;
  readonly #themeSignal = signal(this.#getInitialTheme());
  readonly #systemTheme = signal<'light' | 'dark'>(
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  );

  readonly theme = this.#themeSignal.asReadonly();
  readonly themeInUse = computed<'light' | 'dark'>(() => {
    const selectedTheme = this.theme();

    return selectedTheme === 'system' ? this.#systemTheme() : selectedTheme;
  });

  constructor(rendererFactory: RendererFactory2, destroyRef: DestroyRef) {
    this.#renderer = rendererFactory.createRenderer(null, null);
    this.applyTheme(this.#themeSignal());

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      this.#systemTheme.set(event.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleChange);
    destroyRef.onDestroy(() => mediaQuery.removeEventListener('change', handleChange));

    effect(() => this.updatePrimengTheme(this.themeInUse()));
  }

  get themes() {
    return [
      { value: 'light', label: 'Claro', icon: 'light_mode' },
      { value: 'dark', label: 'Escuro', icon: 'dark_mode' },
      { value: 'system', label: 'Sistema', icon: 'brightness_auto' },
    ] as const;
  }

  #getInitialTheme(): Theme {
    const storedTheme = localStorage.getItem(LOCAL_STORAGE_COLOR_SCHEME) as Theme | null;
    const themeExists = this.themes.some(({ value }) => value === storedTheme);

    return themeExists ? (storedTheme as Theme) : 'system';
  }

  /**
   * Aplica o tema selecionado e atualiza o armazenamento local.
   * Caso o tema seja 'system', ele ajusta systemmaticamente para 'dark' ou 'light' com base na preferência do usuário.
   *
   * @param theme - O tema a ser aplicado. Pode ser 'light', 'dark' ou 'system'.
   */
  applyTheme(theme: Theme) {
    const scheme = theme === 'system' ? 'light dark' : theme;

    this.#renderer.setStyle(document.documentElement, 'color-scheme', scheme);
    this.#themeSignal.set(theme);

    localStorage.setItem(LOCAL_STORAGE_COLOR_SCHEME, theme);
  }

  updatePrimengTheme(theme: Omit<Theme, 'system'>) {
    if (theme === 'dark') {
      this.#renderer.addClass(document.documentElement, 'dark');
    } else {
      this.#renderer.removeClass(document.documentElement, 'dark');
    }
  }
}

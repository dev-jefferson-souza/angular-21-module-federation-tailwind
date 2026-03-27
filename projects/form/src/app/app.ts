import { Component } from '@angular/core';
import { Button } from '@shared/components';
import { ThemeService } from '@shared/services';

@Component({
  selector: 'app-root',
  imports: [Button],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor(readonly themeService: ThemeService) {}
}

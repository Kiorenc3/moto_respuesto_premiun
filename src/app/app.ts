import { Component, signal } from '@angular/core';
import { LandingComponent } from './landing.component';

@Component({
  selector: 'app-root',
  imports: [LandingComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('moto-repuestos-premium');
}

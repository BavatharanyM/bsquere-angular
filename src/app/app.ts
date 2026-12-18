import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './hero/hero';
import { Services } from './services/services';
import { Process } from './process/process';

@Component({
  imports: [Hero, Services, Process],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('bsquere-angular');
}

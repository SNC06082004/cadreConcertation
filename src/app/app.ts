import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Calendrier } from "./calendrier/calendrier";

@Component({
  selector: 'app-root',
  imports: [Calendrier],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cadreG');
}

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Calendrier } from "./calendrier/calendrier";
import { Acceuil } from "./acceuil/acceuil";

@Component({
  selector: 'app-root',
  imports: [Acceuil],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cadreG');
}

import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
@Component({
  selector: 'app-acceuil',
  imports: [RouterModule],
  templateUrl: './acceuil.html',
  styleUrl: './acceuil.css'
})
export class Acceuil {
   constructor(private router: Router) {}

  navigateToCalendarEditor() {
    // Navigue vers la page du calendrier avec un paramètre
    this.router.navigate(['/calendar'], { queryParams: { showEditor: 'true' } });
  }

}

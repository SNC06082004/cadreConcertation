// gestiondirection.ts
import { Component, OnInit, ViewChild, inject } from '@angular/core';
// ... autres imports ...
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog'; // ⭐ NOUVEAU: Import de MatDialog
import { Direction } from '../models/direction.model';
import { CommonModule } from '@angular/common';
import { AccesService } from '../acces-service';
import { Directeurform2 } from '../directeurform2/directeurform2'; 
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-gestiondirection',
  imports: [ 
    CommonModule, MatTableModule, MatPaginatorModule, MatSortModule,
    MatInputModule, MatFormFieldModule, MatIconModule, MatButtonModule
  ],
  templateUrl: './gestiondirection.html',
  styleUrl: './gestiondirection.css'
})
export class Gestiondirection implements OnInit { // Implémente OnInit
  
  // ... propriétés existantes ...
  displayedColumns: string[] = ['id', 'libelle', 'actions'];
  dataSource!: MatTableDataSource<Direction>;

  private apiService = inject(AccesService);
  private dialog = inject(MatDialog); // ⭐ NOUVEAU: Injection du service MatDialog

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.loadDirections();
  }

  // ... loadDirections et applyFilter (inchangés) ...

  loadDirections(): void {
    this.apiService.getDirections().subscribe(data => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.dataSource.filterPredicate = (data: Direction, filter: string) => {
        return data.libelleDir.toLowerCase().includes(filter);
      };
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

 // gestiondirection.ts (Extrait de la classe Gestiondirection)
// ...

// Mise à jour de la signature pour gérer l'ajout et la modification
openAddDirectionDialog(direction?: Direction): void {
    const dialogRef = this.dialog.open(Directeurform2, {
        width: '350px',
        data: direction || null // Passe l'objet direction pour modification
    });

    dialogRef.afterClosed().subscribe(result => {
        if (!result) return;

        if (direction) {
            // ⭐ Cas 1: MODIFICATION (L'objet 'direction' a été passé)
            this.apiService.updateDirection(direction.idDc, result.libelleDir).subscribe({
                next: () => this.loadDirections(),
                error: (err) => console.error("Échec de la modification:", err)
            });
        } else {
            // Cas 2: AJOUT (L'objet 'direction' n'était pas présent)
            this.apiService.addDirection(result).subscribe({
                next: () => this.loadDirections(),
                error: (err) => console.error("Échec de l'ajout:", err)
            });
        }
    });
}

  deleteDirection(id: number): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer la direction avec l'ID ${id}?`)) {
      this.apiService.deleteDirection(id).subscribe({
        next: () => this.loadDirections(),
        error: (err) => console.error("Échec de la suppression:", err)
      });
    }
  }
 }
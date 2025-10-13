import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Direction } from '../models/direction.model';
// import { GestionApiService } from '../services/gestion-api.service';
import { CommonModule } from '@angular/common';
import { AccesService } from '../acces-service';

@Component({
  selector: 'app-gestiondirection',
  imports: [ CommonModule, MatTableModule, MatPaginatorModule, MatSortModule,
    MatInputModule, MatFormFieldModule, MatIconModule, MatButtonModule],
  templateUrl: './gestiondirection.html',
  styleUrl: './gestiondirection.css'
})
export class Gestiondirection {
  // Colonnes à afficher
  displayedColumns: string[] = ['id', 'libelle', 'actions'];
  dataSource!: MatTableDataSource<Direction>;

  private apiService = inject(AccesService);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.loadDirections();
  }

  loadDirections(): void {
    this.apiService.getDirections().subscribe(data => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      // Pour la recherche sur plusieurs colonnes (ici libelle)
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

  openAddDirectionDialog(): void {
    // Logique pour ouvrir un dialogue d'ajout de Direction
    // (Utiliser MatDialog ou un autre composant)
    console.log('Ajouter une Direction...');
    // Après ajout réussi, appeler this.loadDirections();
  }

  deleteDirection(id: number): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer la direction avec l'ID ${id}?`)) {
      this.apiService.deleteDirection(id).subscribe(() => {
        this.loadDirections();
      });
    }
  }
}





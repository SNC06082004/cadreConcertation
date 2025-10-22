import { Component, OnInit, ViewChild, inject } from '@angular/core';
// ... (Imports Material identiques) ...
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Service } from '../models/service.model';
// import { GestionApiService } from './services/gestion-api.service';
import { CommonModule } from '@angular/common';
import { AccesService } from '../acces-service';
import { MatDialog } from '@angular/material/dialog';
import { Serviceform2 } from '../serviceform2/serviceform2';

@Component({
  selector: 'app-gestionservices',
  imports: [
        CommonModule, MatTableModule, MatPaginatorModule, MatSortModule,
    MatInputModule, MatFormFieldModule, MatIconModule, MatButtonModule
  ],
  templateUrl: './gestionservices.html',
  styleUrl: './gestionservices.css'
})
export class Gestionservices implements OnInit{
  private apiService = inject(AccesService);
    private dialog = inject(MatDialog); // 👈 Injection
    // Colonnes à afficher : 'directionLibelle' suppose que votre API Sequelize renvoie la direction associée
  displayedColumns: string[] = ['id', 'nom', 'directionId', 'directionLibelle', 'actions'];
  dataSource!: MatTableDataSource<Service>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.loadServices();
  }

  loadServices(): void {
    this.apiService.getServices().subscribe(data => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      
      // Filtre personnalisé pour la recherche
      this.dataSource.filterPredicate = (data: Service, filter: string) => {
        const dataStr = data.libelleServ + (data.direction?.libelleDir || '') + data.idServ + data.idDc;
        return dataStr.toLowerCase().includes(filter);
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

// Mise à jour de la signature pour gérer l'ajout et la modification
openAddServiceDialog(service?: Service): void {
    const dialogRef = this.dialog.open(Serviceform2, {
        width: '350px',
        data: service || null // Passe l'objet service pour modification
    });

    dialogRef.afterClosed().subscribe(result => {
        if (!result) return;

        // Le résultat contient { idServ, libelleServ, idDc }
        const { idServ, libelleServ, idDc } = result;

        if (service) {
            // ⭐ Cas 1: MODIFICATION
            const updateData = { libelleServ, idDc };
            this.apiService.updateService(idServ, updateData).subscribe({
                next: () => this.loadServices(),
                error: (err) => console.error("Échec de la modification:", err)
            });
        } else {
            // Cas 2: AJOUT
            const addData = { libelleServ, idDc }; // L'idServ est généré par le backend
            this.apiService.addService(addData).subscribe({
                next: () => this.loadServices(),
                error: (err) => console.error("Échec de l'ajout:", err)
            });
        }
    });
}

  deleteService(id: number): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le service avec l'ID ${id}?`)) {
      this.apiService.deleteService(id).subscribe(() => {
        this.loadServices();
      });
    }
  }

}







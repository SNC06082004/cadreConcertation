import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-compte-rendu',
  imports: [CommonModule, FormsModule],
  templateUrl: './compte-rendu.html',
  styleUrl: './compte-rendu.css'
})
export class CompteRendu implements OnInit{
  formData = {
    date: '',
    debut: '08h 00',
    fin: '12h 00',
    lieu: '',
    presidenteSeance: '',
    rapporteur: '',
    participants: '',
    ordreJour: '',
    corpsLettre: ''
  };

  signatures = {
    rapporteur: false,
    presidente: false
  };

  ngOnInit(): void {
    // Définir la date actuelle par défaut
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    this.formData.date = `${year}-${month}-${day}`;
  }

  handleSignature(type: 'rapporteur' | 'presidente'): void {
    this.signatures[type] = true;
  }

  handlePrint(): void {
    window.print();
  }

  handleSend(): void {
    alert('Document envoyé avec succès!');
    // Ici vous pouvez ajouter votre logique d'envoi
  }
}


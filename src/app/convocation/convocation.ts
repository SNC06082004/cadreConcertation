import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-convocation',
  imports: [ 
    CommonModule,
    ReactiveFormsModule, 
    FormsModule
  ],
  templateUrl: './convocation.html',
  styleUrl: './convocation.css'
})
export class Convocation implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  
  noteForm!: FormGroup;
  today: string = new Date().toISOString().split('T')[0];
  selectedFiles: File[] = [];
  signatureChecked: boolean = false;
  formSubmitted: boolean = false;
  currentYear: number = new Date().getFullYear();

  // Texte par défaut du corps de la note
  defaultBodyText = `J'ai l'honneur de convier tous les agents de la DGSI à la première session ordinaire de l'année 2024 de l'assemblée générale, prévue le vendredi 17 Mai 2024 à partir de 08 heures 00 mn dans la salle de réunion de la Direction générale des services informatiques autour de l'ordre du jour suivant :

1. Examen du tableau des missions et tâches de l'AG (CAT) ;
2. Informations
   2.1. Rapport d'activité 2023 de la DGSI (CSISE);
   2.2. Rapport de performance 2023 de la DGSI (CSISE);
   2.3. Etat d'avancement du projet d'appui à la digitalisation des processus de gestion des finances publiques (USI) ;
3. Divers.`;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.noteForm = this.fb.group({
      numero: ['00 3125', Validators.required],
      date: [this.today, Validators.required],
      objet: ['session ordinaire 2024-01 CD-DGSI', Validators.required],
      bodyText: [this.defaultBodyText, Validators.required]
    });
  }

  // Formater la date au format français
  formatDateToFrench(dateString: string): string {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    const months = [
      'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
      'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
    ];
    
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${day} ${month} ${year}`;
  }

  onFileChange(event: any) {
    const files = event.target.files;
    if (files && files.length > 0) {
      // Convertir FileList en Array et ajouter à la liste existante
      const newFiles = Array.from(files) as File[];
      this.selectedFiles = [...this.selectedFiles, ...newFiles];
    }
  }

  removeFile(index: number) {
    this.selectedFiles.splice(index, 1);
    // Réinitialiser l'input file pour permettre de réajouter le même fichier si nécessaire
    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }

  submitForm() {
    this.formSubmitted = true;

    // Vérifier qu'au moins un fichier est ajouté
    if (this.selectedFiles.length === 0) {
      alert('⚠️ Veuillez ajouter au moins un fichier dans les pièces jointes.');
      return;
    }

    if (this.noteForm.valid) {
      const formData = {
        ...this.noteForm.value,
        reference: `N° ${this.currentYear}${this.noteForm.value.numero}MEFP/SG/DGSI`,
        destinataire: 'Tous les membres du comité de direction de la DGSI',
        lieu: 'OUAGADOUGOU',
        attachments: this.selectedFiles.map(f => f.name),
        signatureIncluded: this.signatureChecked
      };
      
      console.log('✅ Données du formulaire :', formData);
     
      alert(`✅ Note enregistrée avec succès !

📋 Référence: ${formData.reference}
📌 Objet: ${formData.objet}
📎 Pièces jointes: ${this.selectedFiles.length} fichier(s)
✍️ Signature: ${this.signatureChecked ? 'Incluse' : 'Non incluse'}`);
     
      // Ici vous pouvez ajouter l'appel à votre service pour sauvegarder
      // this.noteService.saveNote(formData).subscribe(...)
    } else {
      alert('⚠️ Veuillez remplir tous les champs obligatoires.');
      this.markFormGroupTouched(this.noteForm);
    }
  }

  // Méthode pour imprimer la note
  printNote() {
    if (this.selectedFiles.length === 0) {
      const confirm = window.confirm('⚠️ Aucune pièce jointe ajoutée. Voulez-vous imprimer quand même ?');
      if (!confirm) return;
    }

    if (!this.noteForm.valid) {
      alert('⚠️ Veuillez remplir tous les champs obligatoires avant d\'imprimer.');
      this.markFormGroupTouched(this.noteForm);
      return;
    }

    window.print();
  }

  // Méthode pour marquer tous les champs comme touchés
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  // Méthode pour réinitialiser le formulaire
  resetForm() {
    this.noteForm.reset({
      numero: '',
      date: this.today,
      objet: '',
      bodyText: this.defaultBodyText
    });
    this.selectedFiles = [];
    this.signatureChecked = false;
    this.formSubmitted = false;
    
    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }

  // Méthode pour obtenir la référence complète
  getFullReference(): string {
    const numero = this.noteForm.get('numero')?.value || '___';
    return `N° ${this.currentYear}${numero}MEFP/SG/DGSI`;
  }

  // Validation des champs
  get numeroInvalid(): boolean {
    const control = this.noteForm.get('numero');
    return !!(control && control.invalid && control.touched);
  }

  get objetInvalid(): boolean {
    const control = this.noteForm.get('objet');
    return !!(control && control.invalid && control.touched);
  }

  get dateInvalid(): boolean {
    const control = this.noteForm.get('date');
    return !!(control && control.invalid && control.touched);
  }

  get bodyTextInvalid(): boolean {
    const control = this.noteForm.get('bodyText');
    return !!(control && control.invalid && control.touched);
  }
}
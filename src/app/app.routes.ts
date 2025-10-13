import { Routes } from '@angular/router';
import { Acceuil } from './acceuil/acceuil';
import { Calendrier } from './calendrier/calendrier';
import { Convocation } from './convocation/convocation';
import { Admin } from './admin/admin';
import { GestionAgent } from './gestion-agent/gestion-agent';
import { GestionConcert } from './gestion-concert/gestion-concert';
import { Connexion } from './connexion/connexion';
import { Inscription } from './inscription/inscription';
import { CompteRendu } from './compte-rendu/compte-rendu';
import { Gestiondirection } from './gestiondirection/gestiondirection';
import { Gestionservices } from './gestionservices/gestionservices';

export const routes: Routes = [    
    {
        path:'',
        redirectTo:'Connexion',
        pathMatch:'full'
    },
    
    {
    path:'home',
    component: Acceuil
    },

    {
    path:'calendr',
    component: Calendrier
    },
        {
    path:'convocation',
    component: Convocation
    }, 
           {
    path:'Admin',
    component: Admin
    },
               {
    path:'GestionAgent',
    component: GestionAgent
    },
                   {
    path:'GestionConcert',
    component: GestionConcert
    },
                       {
    path:'Connexion',
    component: Connexion
    },
                           {
    path:'Inscription',
    component: Inscription
    },
                               {
    path:'Convocation',
    component: Convocation
    },
                               {
    path:'CompteRendu',
    component: CompteRendu
    },
                                   {
    path:'Gestiondirection',
    component: Gestiondirection
    },
                               {
    path:'Gestionservices',
    component: Gestionservices
    }
    
];

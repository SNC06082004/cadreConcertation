import { Routes } from '@angular/router';
import { Acceuil } from './acceuil/acceuil';
import { Calendrier } from './calendrier/calendrier';
import { Convocation } from './convocation/convocation';
import { Admin } from './admin/admin';
import { GestionAgent } from './gestion-agent/gestion-agent';
import { GestionConcert } from './gestion-concert/gestion-concert';
import { Connexion } from './connexion/connexion';
import { Inscription } from './inscription/inscription';

export const routes: Routes = [    
    {
        path:'',
        redirectTo:'home',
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
    }

    
];

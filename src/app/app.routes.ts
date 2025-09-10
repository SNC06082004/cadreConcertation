import { Routes } from '@angular/router';
import { Acceuil } from './acceuil/acceuil';
import { Calendrier } from './calendrier/calendrier';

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
    }
];

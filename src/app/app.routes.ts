import { Routes } from '@angular/router';
import {MenuComponent} from "./components/menu/menu.component";

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'menu',
    pathMatch: 'full',
  },
  {
    path:"menu",
    loadComponent:()=>import('./components/menu/menu.component').then((m)=>m.MenuComponent),
    children:[
      {
        path:'',
        redirectTo:'plantilla',
        pathMatch:'full'
      },
      {
        path: 'plantilla',
        loadComponent: () => import('./pages/plantilla/plantilla.page').then( m => m.PlantillaPage)
      },
      {
        path: 'clasificacion',
        loadComponent: () => import('./pages/clasificacion/clasificacion.page').then( m => m.ClasificacionPage)
      },
      {
        path: 'mercado',
        loadComponent: () => import('./pages/mercado/mercado.page').then( m => m.MercadoPage)
      },
      {
        path: 'perfil',
        loadComponent: () => import('./pages/perfil/perfil.page').then( m => m.PerfilPage)
      },
    ]
  },
];

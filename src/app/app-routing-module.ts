import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

//Página de inicio
import { Home } from './home/home';

//Feature Personas
//import { PersonasComponent } from './features/personas/pages/personas';

//Feature Productos
import { Productos } from './features/productos/pages/productos';

//Feature Suppliers
//import { Suppliers } from './features/suppliers/pages/suppliers'; 

//Definición de rutas
const routes: Routes = [

  //Ruta raíz redirige a Home
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },

  //Home
  {
    path: 'home',
    component: Home,
  },

  //Personas
  //{
    //path: 'personas',
    //component: PersonasComponent,
  //},

  //Productos
  {
    path: 'productos',
    component: Productos,
  },

  //Suppliers
  //{
    //path: 'suppliers',
    //component: Suppliers,
  //},

  //Rutas no encontradas
  {
    path: '**',
    redirectTo: 'home',
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
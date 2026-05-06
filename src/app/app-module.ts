import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './components/header/header';
import { Home } from './home/home';
import { Clients } from './clients/clients';
import { ClientForm } from './components/client-form/client-form';
import { ClientList } from './components/client-list/client-list';
import { Productos } from './productos/productos';
import { ProductoForm } from './productos/components/producto-form/producto-form';
import { ProductoList } from './productos/components/producto-list/producto-list';
import { PersonasComponent } from './personas/personas';
import { PersonList } from './personas/components/person-list/person-list';
import { PersonForm } from './personas/components/person-form/person-form';
import { Suppliers } from './suppliers/suppliers';
import { SupplierForm } from './suppliers/components/supplier-form/supplier-form';
import { SupplierList } from './suppliers/components/supplier-list/supplier-list';
@NgModule({
  declarations: [
    App,
    Header,
    Home,
    Clients,
    ClientForm,
    ClientList,
    Productos,
    ProductoForm,
    ProductoList,
    PersonasComponent,
    PersonList,
    PersonForm,
    Suppliers,
    SupplierForm,
    SupplierList,
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
  ],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}

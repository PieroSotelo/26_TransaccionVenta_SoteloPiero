import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './components/header/header';
import { Clients } from './clients/clients';
import { ClientForm } from './components/client-form/client-form';
import { ClientList } from './components/client-list/client-list';

@NgModule({
  declarations: [
    App,
    Header,
    Clients,
    ClientForm,
    ClientList,
  ],
  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
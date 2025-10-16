import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClientsRoutingModule } from './clients-routing-module';
import { Clients } from './clients';
import { FooterModule, HeaderModule } from "../../shared";
import { Main } from './main/main';
import { Add } from './main/add/add';
import { List } from './main/list/list';
import { CreateCompte } from './main/add/create-compte/create-compte';
import { ClientService } from '../../core/services/client-service';
import { CompteService } from '../../core/services/compte-service';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    Clients,
    Main,
    Add,
    List,
    CreateCompte
  ],
  imports: [
    CommonModule,
    ClientsRoutingModule,
    FooterModule,
    HeaderModule,
    HttpClientModule,
    FormsModule, 
    ReactiveFormsModule
],
providers: [ClientService, CompteService]
})
export class ClientsModule { }

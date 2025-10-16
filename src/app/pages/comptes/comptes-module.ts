import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ComptesRoutingModule } from './comptes-routing-module';
import { Comptes } from './comptes';
import { Main } from './main/main';
import { EtatCompte } from './main/etat-compte/etat-compte';
import { ListComptes } from './main/list-comptes/list-comptes';
import { FooterModule, HeaderModule } from '../../shared';
import { OperationService } from '../../core/services/operation-service';
import { CompteService } from '../../core/services/compte-service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Historiques } from './main/historiques/historiques';



@NgModule({
  declarations: [
    Comptes,
    Main,
    EtatCompte,
    ListComptes,
    Historiques
  ],
  imports: [
    CommonModule,
    ComptesRoutingModule,
    HeaderModule,
    FooterModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [OperationService, CompteService]

})
export class ComptesModule { }

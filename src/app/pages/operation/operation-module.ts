import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OperationRoutingModule } from './operation-routing-module';
import { Operation } from './operation';
import { Main } from './main/main';
import { Retrait } from './retrait/retrait';
import { Versement } from './versement/versement';
import { Virement } from './virement/virement';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { OperationService } from '../../core/services/operation-service';
import { CompteService } from '../../core/services/compte-service';
import { Header } from '../../shared/modules/header/header';
import { Footer } from '../../shared/modules/footer/footer';
import { FooterModule, HeaderModule } from '../../shared';


@NgModule({
  declarations: [
    Operation,
    Main,
    Retrait,
    Versement,
    Virement
  ],
  imports: [
    CommonModule,
    OperationRoutingModule,
    HeaderModule,
    FooterModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [OperationService, CompteService]
})
export class OperationModule { }

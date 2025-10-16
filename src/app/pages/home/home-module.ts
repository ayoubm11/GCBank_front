import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing-module';
import { Home } from './home';
import { Main } from './main/main';
import { HeaderModule, FooterModule } from "../../shared";


@NgModule({
  declarations: [
    Home,
    Main,
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    HeaderModule,
    FooterModule
]
})
export class HomeModule { }

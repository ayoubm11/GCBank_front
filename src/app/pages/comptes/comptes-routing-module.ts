import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Comptes } from './comptes';

const routes: Routes = [
  { path:'', component: Comptes}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ComptesRoutingModule { }

import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Footer } from './footer';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    Footer
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    Footer
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class FooterModule { }

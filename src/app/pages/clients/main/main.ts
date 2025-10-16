import { Component } from '@angular/core';

@Component({
  selector: 'app-main',
  standalone: false,
  templateUrl: './main.html',
  styleUrl: './main.scss'
})
export class Main {
  isNewClient = false;
 isListClient = false;

 clickAdd = () => {
   this.isListClient = false;
   this.isNewClient = true;
   }

 clickList = () => {
  this.isListClient = true;
  this.isNewClient = false;
  }
}

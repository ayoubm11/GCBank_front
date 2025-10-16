import { Component } from '@angular/core';
import { ClientService } from '../../../../core/services/client-service';
import { Client } from '../../../../core/models/client';

@Component({
  selector: 'app-list',
  standalone: false,
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List {
    clients: Client[]= [];

  constructor(private _clientService: ClientService) {
    this.getClients();
  }

  getClients() {
    this._clientService.getClients().subscribe({
      next: (clients: Client[]) =>{
        this.clients.push(...clients);
      },
      error: (error: any) =>{},
      complete: () =>{}
    })
  }
}

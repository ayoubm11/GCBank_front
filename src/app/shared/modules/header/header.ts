import { Component,Input, OnInit, TemplateRef } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
    user_role: string =  'admin';
    public navs =  [
        { path: '/groups', name: 'Groupes',  role: 'admin' },
        { path: '/employees', name: 'Employés',  role: 'admin' },
        { path: '/agences', name: 'Agences',  role: 'admin' },
        { path: '/clients', name: 'Clients',  role: 'admin' },
        { path: '/comptes', name: 'Comptes',  role: 'admin' },
        { path: '/operations', name: 'Opérations',  role: 'admin' },
        { path: '/dashboard', name: 'Dashboard',  role: 'admin' },
        { path: '/espace-client', name: 'Espace Client',  role: 'client' }
    ]
}

import { Component, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-list-users',
  imports: [MatTableModule, MatButtonModule,MatDividerModule, RouterLink, MatIconModule, MatMenuModule, MatInputModule, MatFormFieldModule, MatCardModule,MatChipsModule],
  templateUrl: './list-users.html',
  styleUrl: './list-users.scss',
})
export class ListUsers {
// En tu .ts
displayedColumns: string[] = ['position', 'name', 'email', 'role', 'status', 'actions'];

dataSourceUsuarios = [
  { position: 1, name: 'Juan Pérez', email: 'juan@mail.com', role: 'Administrador', status: 'Activo' },
  { position: 2, name: 'María López', email: 'maria@mail.com', role: 'Vendedor', status: 'Activo' },
  { position: 3, name: 'Carlos Ruiz', email: 'carlos@mail.com', role: 'Comprador', status: 'Inactivo' },
];
 
}

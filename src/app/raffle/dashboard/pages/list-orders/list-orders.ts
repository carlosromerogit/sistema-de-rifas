import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from "@angular/router";

interface Orden {
  id: string;
  usuario: string;
  rifa: string;
  cantidadBoletos: number;
  total: number;
  fecha: string;
  estado: 'Pendiente' | 'Completado' | 'Cancelado';
}
@Component({
  selector: 'app-list-orders',
  imports: [MatTableModule, MatIconModule, MatInputModule,RouterLink, MatButtonModule, MatDividerModule, MatMenuModule, MatSelectModule, MatFormFieldModule, MatCardModule, MatSelectModule, RouterLink],
  templateUrl: './list-orders.html',
  styleUrl: './list-orders.scss',
})
export class ListOrders {
  displayedColumns: string[] = ['id', 'usuario', 'rifa', 'boletos', 'total', 'fecha', 'estado', 'actions'];

  dataSource = signal<Orden[]>([
    { id: 'ORD-001', usuario: 'Juan Pérez', rifa: 'iPhone 15 Pro', cantidadBoletos: 5, total: 50.00, fecha: '2026-03-25', estado: 'Completado' },
    { id: 'ORD-002', usuario: 'Maria G.', rifa: 'Tesla Model 3', cantidadBoletos: 2, total: 100.00, fecha: '2026-03-26', estado: 'Pendiente' },
  ]);
}

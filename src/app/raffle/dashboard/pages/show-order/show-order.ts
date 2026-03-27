import { DecimalPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

interface DetalleOrden {
  id: string;
  fecha: string;
  estadoPago: 'Aprobado' | 'Pendiente' | 'Rechazado';
  metodoPago: string;
  total: number;
  usuario: {
    nombre: string;
    email: string;
    telefono: string;
  };
  rifa: {
    nombre: string;
    premio: string;
    foto: string;
  };
  boletos: string[]; // Ejemplo: ['001', '025', '144']
}
@Component({
  selector: 'app-show-order',
  imports: [MatIconModule, MatCardModule, MatDividerModule, DecimalPipe, MatButtonModule, RouterLink],
  templateUrl: './show-order.html',
  styleUrl: './show-order.scss',
})
export class ShowOrder {
  orden = signal<DetalleOrden>({
    id: 'ORD-7742',
    fecha: '26/03/2026 14:30',
    estadoPago: 'Aprobado',
    metodoPago: 'Transferencia Bancaria',
    total: 150.00,
    usuario: {
      nombre: 'Juan Pérez',
      email: 'juan.perez@email.com',
      telefono: '+1 809-555-0123'
    },
    rifa: {
      nombre: 'Gran Rifa de Verano',
      premio: 'Toyota Hilux 2024',
      foto: 'assets/rifa-auto.jpg'
    },
    boletos: ['005', '012', '088', '124', '552']
  });
}

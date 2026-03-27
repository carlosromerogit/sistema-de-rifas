import { DecimalPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
// Importar MatCard, MatButton, MatTable, MatIcon, MatDivider, etc.
@Component({
  selector: 'app-show-user',
  imports: [MatCardModule, MatButtonModule, MatTableModule, RouterLink, MatIconModule, MatDividerModule, DecimalPipe, MatMenuModule],
  templateUrl: './show-user.html',
  styleUrl: './show-user.scss',
})
export class ShowUser {
  usuario = signal({
    nombre: 'Juan Pérez',
    email: 'juan.perez@email.com',
    telefono: '+1 829-555-0101',
    fechaRegistro: '12/01/2026',
    rol: 'Comprador',
    estado: 'Activo',
    totalInvertido: 450.00,
    rifasParticipadas: 8
  });

  // Historial de compras
  columnasHistorial: string[] = ['orden', 'rifa', 'fecha', 'cantidad', 'total', 'status', 'actions'];
  historialCompras = signal([
    { orden: 'ORD-1022', rifa: 'iPhone 15 Pro', fecha: '20/03/2026', cantidad: 5, total: 50.00, status: 'Completado' },
    { orden: 'ORD-0988', rifa: 'Tesla Model 3', fecha: '15/02/2026', cantidad: 2, total: 100.00, status: 'Completado' },
    { orden: 'ORD-0850', rifa: 'Viaje a Cancún', fecha: '05/02/2026', cantidad: 10, total: 200.00, status: 'Cancelado' },
  ]);
}

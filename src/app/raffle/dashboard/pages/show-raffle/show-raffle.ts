import { DecimalPipe, PercentPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-show-raffle',
  imports: [MatCardModule, MatTableModule, MatButtonModule,RouterLink, MatIconModule, MatProgressBarModule, PercentPipe, DecimalPipe, MatDividerModule],
  templateUrl: './show-raffle.html',
  styleUrl: './show-raffle.scss',
})
export class ShowRaffle {
  rifa = signal({
    id: 'RIFA-552',
    nombre: 'Sorteo Camioneta Hilux 2024',
    estado: 'Activa',
    precioBoleto: 25.00,
    totalBoletos: 1000,
    vendidos: 650,
    recaudado: 16250.00,
    fechaSorteo: '15/12/2026',
    descripcion: 'Gran sorteo pro-fondos para la remodelación del polideportivo.',
    premio: 'Toyota Hilux Full Equipo'
  });

  // Para la tabla de participantes dentro de la rifa
  columnasParticipantes: string[] = ['boleto', 'usuario', 'fecha', 'monto'];
  ultimosMovimientos = signal([
    { boleto: '045', usuario: 'Pedro Armas', fecha: '26/03/2026', monto: 25.00 },
    { boleto: '112', usuario: 'Ana Beltrán', fecha: '26/03/2026', monto: 25.00 },
    { boleto: '882', usuario: 'Luis Arce', fecha: '25/03/2026', monto: 50.00 },
  ]);
}

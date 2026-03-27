import { Component, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatAnchor, MatButtonModule } from "@angular/material/button";
interface VentaReciente {
  id: string;
  usuario: string;
  rifa: string;
  monto: number;
  fecha: string;
}
interface RifaProxima {
  id: number;
  nombre: string;
  dias: number;
  porcentaje: number;
}
@Component({
  selector: 'app-stats',
  imports: [MatCardModule, MatIconModule, MatDividerModule, MatTableModule, MatAnchor, MatButtonModule],
  templateUrl: './stats.html',
  styleUrl: './stats.scss',
})
export class Stats {
  displayedColumns: string[] = ['id', 'usuario', 'rifa', 'monto'];

  // Datos reactivos usando Signals
  ultimasVentas = signal<VentaReciente[]>([
    { id: 'ORD-991', usuario: 'Marcos Díaz', rifa: 'iPhone 15', monto: 25.00, fecha: '14:20' },
    { id: 'ORD-990', usuario: 'Elena Roa', rifa: 'Tesla M3', monto: 100.00, fecha: '13:45' },
    { id: 'ORD-989', usuario: 'Roberto G.', rifa: 'Viaje Cancún', monto: 50.00, fecha: '12:10' },
    { id: 'ORD-988', usuario: 'Ana Lucía', rifa: 'iPhone 15', monto: 25.00, fecha: '11:05' },
  ]);

  proximas = signal<RifaProxima[]>([
    { id: 1, nombre: 'Sorteo iPhone 15 Pro', dias: 2, porcentaje: 85 },
    { id: 2, nombre: 'Camioneta Hilux 2024', dias: 5, porcentaje: 60 },
    { id: 3, nombre: 'Smart TV 75"', dias: 7, porcentaje: 40 }
  ]);

  // Resumen de KPIs (Podrían venir de un servicio)
  stats = signal({
    ingresos: 45280,
    ticketsHoy: 42,
    usuariosTotal: 842,
    rifasPorCerrar: 3
  });

  constructor() {}

  ngOnInit(): void {
    // Aquí llamarías a tu servicio para cargar los datos reales
    // this.dashboardService.getStats().subscribe(data => this.stats.set(data));
  }

  // Métodos de acción rápida
  exportarReporte() {
    console.log('Generando reporte PDF...');
  }

  navegarARifa(id: number) {
    console.log('Navegando a la rifa:', id);
  }
}

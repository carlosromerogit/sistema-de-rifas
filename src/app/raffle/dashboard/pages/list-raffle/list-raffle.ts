import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from "@angular/material/card";
import { MatFormField, MatInputModule, MatLabel } from "@angular/material/input";
import { MatSelect, MatOption } from "@angular/material/select";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { DatePipe } from '@angular/common';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDividerModule } from '@angular/material/divider';
import { MatAnchor, MatButtonModule } from "@angular/material/button";
import { RouterLink } from '@angular/router';

 interface PeriodicElement {
  name: string;
  position: number;
  date: number;
  status: string;
}

 const ELEMENT_DATA: PeriodicElement[] = [
  {position: 1, name: 'Rifa 1', date: 1.0079, status: 'activa'},
  {position: 2, name: 'Rifa 2', date: 4.0026, status: 'activa'},
  {position: 3, name: 'Rifa 3', date: 6.941, status: 'activa'},
  {position: 4, name: 'Rifa 4', date: 9.0122, status: 'inactiva'},
  {position: 5, name: 'Rifa 5', date: 10.811, status: 'activa'},
  {position: 6, name: 'Rifa 6', date: 12.0107, status: 'inactiva'},
  {position: 7, name: 'Rifa 7', date: 14.0067, status: 'inactiva'},
  {position: 8, name: 'Rifa 8', date: 15.9994, status: 'activa'},
  {position: 9, name: 'Rifa 9', date: 18.9984, status: 'activa'},
  {position: 10, name: 'Rifa 10', date: 20.1797, status: 'activa'},
];


@Component({
  selector: 'app-list-raffle',
  imports: [MatIconModule, MatMenuModule, MatDividerModule, RouterLink, MatTableModule,MatIconModule, MatButtonModule, MatTableModule, DatePipe, MatDividerModule, MatInputModule, MatPaginatorModule, MatCardModule, MatChipsModule, MatFormFieldModule, MatProgressBarModule, MatLabel, MatSelect, MatOption, MatDatepickerModule, FormsModule, ReactiveFormsModule, MatAnchor],
  templateUrl: './list-raffle.html',
  styleUrl: './list-raffle.scss',
})
export class ListRaffle {
 
  

 displayedColumns: string[] = ['position', 'name', 'date', 'status', 'actions'];
  dataSource = ELEMENT_DATA;

editar(rifa: any) {
    console.log('Editando:', rifa);
  }

  eliminar(rifa: any) {
    console.log('Eliminando:', rifa);
  }
}

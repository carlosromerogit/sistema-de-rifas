import { Component, computed, inject, signal } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { RouterLink, RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-dashboard-component',
  imports: [
        MatInputModule, 
             MatButtonModule, 
             MatSidenavModule, 
             MatToolbarModule, 
             MatListModule, 
             MatIconModule, 
             MatCardModule, 
             MatSelectModule, 
             FormsModule,
             TitleCasePipe,
             MatFormFieldModule,
             MatSlideToggleModule,
             MatDatepickerModule,
             ReactiveFormsModule,
             MatButtonToggleModule,
             MatCheckboxModule,
             RouterOutlet,
             RouterLink
  ],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.scss',
  providers:[provideNativeDateAdapter()]
})
export class DashboardComponent {
showFiller = false;
  formBuilder = inject(FormBuilder);

  fragments = [{label:'Rifas', icon:'local_activity'}];
  isChecked = true;
  foods = [
    {value: 'steak-0', viewValue: 'Steak'},
    {value: 'pizza-1', viewValue: 'Pizza'},
    {value: 'tacos-2', viewValue: 'Tacos'},
  ];
  onInputChange(elemento: HTMLInputElement) {
    const valorLimpio = elemento.value.replace(/\D/g, '');
    if (!valorLimpio) {
      elemento.value = '';
      return;
    }
    elemento.value = new Intl.NumberFormat('en-US').format(Number(valorLimpio));
  }

  raffleMenu = [
    {
      label: "Rifas"
    },
  ]

  salesMenu = [
    {
      label: "Rifas"
    },
  ]
  
  usersMenu = [
    {
      label:"Usuarios"
    }
  ]

  selectedMenu = signal('raffles')
  
}

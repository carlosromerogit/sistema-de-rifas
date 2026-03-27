import { Component, computed, ElementRef, signal, ViewChild } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatAnchor, MatButtonModule } from "@angular/material/button";
import { MatFormField, MatInput, MatInputModule } from '@angular/material/input';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';



const today = new Date();
const month = today.getMonth();
const year = today.getFullYear();

interface RifaImages {
  principal: string | null;
  secundarias: string[];
}
@Component({
  selector: 'app-create-raffle',
  imports: [MatCardModule,MatIconModule, MatTooltipModule, MatAnchor, MatButtonModule, MatFormField, MatInput, MatInputModule, MatDatepickerModule, FormsModule, ReactiveFormsModule],
  templateUrl: './create-raffle.html',
  styleUrl: './create-raffle.scss',
  providers: [provideNativeDateAdapter()]
})
export class CreateRaffle {


    readonly campaignOne = new FormGroup({
    start: new FormControl(new Date(year, month, 13)),
    end: new FormControl(new Date(year, month, 16)),
  });

  readonly campaignTwo = new FormGroup({
      start: new FormControl(new Date(year, month, 15)),
      end: new FormControl(new Date(year, month, 19)),
    });


    @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  
  images = signal<RifaImages>({ principal: null, secundarias: [] });
  isDragOver = signal(false);

  // Procesa los archivos y decide dónde ponerlos
  async processFiles(files: FileList) {
    const fileArray = Array.from(files);
    
    for (const file of fileArray) {
      if (!file.type.startsWith('image/')) continue;

      const base64 = await this.fileToBase64(file);

      this.images.update(state => {
        // 1. Si no hay principal, esta es la principal
        if (!state.principal) {
          return { ...state, principal: base64 };
        }
        // 2. Si ya hay principal y espacio en secundarias, agregar
        if (state.secundarias.length < 4) {
          return { ...state, secundarias: [...state.secundarias, base64] };
        }
        return state;
      });
    }

    // CRUCIAL: Limpiamos el valor del input para que permita subir el mismo archivo después
    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }

  // Helper para convertir a Base64
  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) this.processFiles(input.files);
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragOver.set(false);
    if (event.dataTransfer?.files) this.processFiles(event.dataTransfer.files);
  }

  removePrincipal() {
    this.images.update(state => ({ ...state, principal: null }));
  }

  removeSecundaria(index: number) {
    this.images.update(state => ({
      ...state,
      secundarias: state.secundarias.filter((_, i) => i !== index)
    }));
  }
}

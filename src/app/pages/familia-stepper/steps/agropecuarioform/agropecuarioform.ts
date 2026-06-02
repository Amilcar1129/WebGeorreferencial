import { Component, inject, OnInit , Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder,FormGroup, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-agropecuarioform',
  standalone: true,
  exportAs: 'appAgropecuarioform',
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './agropecuarioform.html',
  styleUrl: './agropecuarioform.scss',
  //importa los modulos de angular material son todos los que llevan 'Mat' para los controles de formularios y botones 
  // usar reactiveformmodule para trabajar formularios reactivos
})
export class AgropecuarioformComponent implements OnInit {
  
  @Input() formGroup!: FormGroup; 
  private fb = inject (FormBuilder);

  /*formGroup : FormGroup = this.fb.group({
    cultivos : this.fb.array([])
    // se crea FronGroup llamdo fromGroup  un Formarray que contendra varias formularios de cultivos
  });
*/

  get cultivosArray(): FormArray {
    return this.formGroup.get('cultivos') as FormArray;
//facilita el acceso al arrar de cultivos desde el html
  }
  agregarCultivo(): void {
    const cultivoForm = this.fb.group({
      tipo_cultivo: ['', Validators.required],
      hectareas : [0, [Validators.required, Validators.min(0.01)]],
      sistema_riego: ['', Validators.required],
      produccion_kg : [0, [Validators.required, Validators.min(0)]],

      // se crea un nuevo FormGroup con esos campos y su validaciones
    });
    this.cultivosArray.push(cultivoForm);
// luego lo agrega aqui en el array 
  }

  eliminarCultivo(index: number): void {
    this.cultivosArray.removeAt(index);
    // El método eliminarCultivo(index: number) elimina un formulario de cultivo en la posición indicada
  }

  ngOnInit(): void {
     //  Inicializas el control 'cultivos' dentro del FormGroup del padre
    if (!this.formGroup.get('cultivos')) {
      this.formGroup.addControl('cultivos', this.fb.array([]));
    }
    this.agregarCultivo();
    console.log('Cultivos array:', this.cultivosArray.value);
}
}

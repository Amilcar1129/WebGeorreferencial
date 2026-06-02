import { Component, inject, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, Validators, ReactiveFormsModule  } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-pecuarioform',
  standalone: true,
  exportAs: 'appPecuarioform',
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './pecuarioform.html',
  styleUrl: './pecuarioform.scss',
})
export class PecuarioformComponent implements OnInit {

  @Input() formGroup!: FormGroup;
  private fb = inject (FormBuilder);

 /* formGroup : FormGroup = this.fb.group({
    animales: this.fb.array([])
//se crea un FormGroup llamado formGrup con un unico campo llamado animales es decir unFormArray que contendra varios formularios de animales
  });*/
  get animalesArray(): FormArray {
    return this.formGroup.get('animales') as FormArray;
//para acceder al Formarray  el array de animales desde html 
  }

  agregarAnimal(): void {
    const animalForm = this.fb.group({
      tipo_animal : ['', Validators.required ],
      cantidad : [0, [Validators.required, Validators.min(1)]],
      produccion_litros:[0],
      destino: ['', Validators.required]
// crea un nuevo FormGroup con los campos dados aqui 

    });
    this.animalesArray.push(animalForm);
    //aqui los agrega al FormArray
  }

  eliminarAnimal(index: number):void {
    this.animalesArray.removeAt(index);
  //en este metodo elimin ael formulario animal en la posicion inquicada
  }

  ngOnInit(): void {
    // Inicializas el control 'animales' dentro del FormGroup del padre
    if (!this.formGroup.get('animales')) {
      this.formGroup.addControl('animales', this.fb.array([]));
    }
    this.agregarAnimal();
  }
}

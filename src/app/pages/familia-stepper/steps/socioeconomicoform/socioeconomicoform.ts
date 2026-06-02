import { Component, inject,Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatCheckboxModule} from '@angular/material/checkbox';

@Component({
  selector: 'app-socioeconomicoform',
  standalone: true,
  exportAs: 'appSocioeconomicoform',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule
  ],
  templateUrl: './socioeconomicoform.html',
  styleUrl: './socioeconomicoform.scss',
})
export class SocioeconomicoformComponent  implements OnInit {
  
  @Input() formGroup!: FormGroup;
  private fb = inject (FormBuilder);

  nivelesEducativos=['Ninguno', 'Primaria', 'Secundaria', 'Superior', 'Posgrado'];
  fuentesIngreso=['Agricultura', 'Ganadería', 'Comercio', 'Empleo público', 'Empleo privado', 'Remesas', 'Jornalero', 'Otro'];
  servicioLista=['Agua potable', 'Electricidad', 'Letrina', 'Alcantarillado', 'Internet', 'Telefonía móvil', 'Gas domiciliario'];
  //estas lista se usan en el html para poblar select   checkbox
  
/*  formGroup: FormGroup = this.fb.group({
    ingreso_mensual: [0, []],
    nivel_educativo: [''],
    fuente_ingresos: [''],
    acceso_servicios: [[]]
    //FormBuilder para crear el formulario reactivo
  });*/
 ngOnInit(): void {
    //  Inicializas los controles dentro del FormGroup del padre
    if (!this.formGroup.get('ingreso_mensual')) {
      this.formGroup.addControl('ingreso_mensual', this.fb.control(0, []));
    }
    if (!this.formGroup.get('nivel_educativo')) {
      this.formGroup.addControl('nivel_educativo', this.fb.control(''));
    }
    if (!this.formGroup.get('fuente_ingresos')) {
      this.formGroup.addControl('fuente_ingresos', this.fb.control(''));
    }
    if (!this.formGroup.get('acceso_servicios')) {
      this.formGroup.addControl('acceso_servicios', this.fb.control([]));
    }
  }

  onServicioChange(servicio: string, checked: boolean): void  {
    const current = this.formGroup.get('acceso_servicios')?.value || [];
      if(checked) {
        this.formGroup.get('acceso_servicios')?.setValue([...current, servicio]);
      }else {
         this.formGroup.get('acceso_servicios')?.setValue(current.filter((s: string) => s !== servicio));    
      }
                                                                                          
     }

     //este metodo se ejecuta cada vez que el ususario marca o desmaca un servicio 
     //obtiene el valor actual en acceso_servicio y 
     // lo actualiza añadiendo o quitando el servicio seleccionado dependiendo de si el checkbox esta marcado o no
}
import { Component, inject,Input, OnInit, ViewChild  } from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, ReactiveFormsModule,Validators} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import {Comunidad} from '../../../../Interfaces';
import { ComunidadService } from '../../../../services/comunidad';
import { MapaComponent } from '../../../../components/mapa/mapa';
import { FeatureCollection } from 'geojson';

@Component({
  selector: 'app-familiaform',
  standalone: true,
  exportAs: 'appFamiliaform',
  imports: [  CommonModule, ReactiveFormsModule,MatFormFieldModule,MatInputModule,MatSelectModule, MapaComponent],
  templateUrl: './familiaform.html',
  styleUrl: './familiaform.scss',
  //Importa módulos de Angular Material (MatFormFieldModule, MatInputModule, MatSelectModule) para los controles de formulario.
})
export class FamiliaformComponent implements OnInit {

   @Input() formGroup!: FormGroup; 
  @ViewChild('mapa') mapaComponent!: MapaComponent; 
// mapaComponent para acceder al componente hijo MapaComponent
//Una vez que se recibe el GeoJSON, se llama a mapaComponent.cargarGeoJSON(geojson) para dibujar las comunidades en el mapa
  
private fb = inject(FormBuilder);
private comunidadService = inject(ComunidadService);
private snackBar = inject (MatSnackBar);
 //FormBuilder para crear el formulario reactivo y ComunidadService para obtener las comunidades disponibles en el select


 comunidades: Comunidad[] = [];
 geojsonData: FeatureCollection | null = null;
 comunidadSeleccionada: Comunidad | null = null;


/*formGroup:FormGroup = this.fb.group({
  apellido_jefe:['',Validators.required],
  nombre_jefae:['',Validators.required],
  n_integrantes:[1, [Validators.required, Validators.min(1)]],
  tipo_vivienda:['',Validators.required],
  comunidad_id:['',Validators.required]
//Usa FormBuilder para crear un formulario reactivo (formGroup)campos del formularios con sus validaciones correspondientes
});

ngOnInit(): void {
  this.cargarComunidades();
//al iniciar llama a cargarcomunidades para traer todas las comuhidades disponibles 
}*/
ngOnInit(): void {
    // 👇 Inicializas los controles dentro del FormGroup del padre
    if (!this.formGroup.get('apellido_jefe')) {
      this.formGroup.addControl('apellido_jefe', this.fb.control('', Validators.required));
    }
    if (!this.formGroup.get('nombre_jefe')) {
      this.formGroup.addControl('nombre_jefe', this.fb.control('', Validators.required));
    }
    if (!this.formGroup.get('n_integrantes')) {
      this.formGroup.addControl('n_integrantes', this.fb.control(1, [Validators.required, Validators.min(1)]));
    }
    if (!this.formGroup.get('tipo_vivienda')) {
      this.formGroup.addControl('tipo_vivienda', this.fb.control('', Validators.required));
    }
    if (!this.formGroup.get('comunidad_id')) {
      this.formGroup.addControl('comunidad_id', this.fb.control('', Validators.required));
    }

    this.cargarComunidades();
  }
cargarComunidades():void{
  this.comunidadService.getAll().subscribe({
    next:(data)=> {
      this.comunidades = data;
      this.cargarGeoJSON();
    },
    error:() => this.snackBar.open('Error al cargar comunidades ', 'cerrar',{duration:2000})
  });
//consulta al backend las comunidades y se cargan correctamente llamaa cargargeojasib para obtener datos espaciales
}
cargarGeoJSON(): void {
  this.comunidadService.getGeoJSON().subscribe((geojson: FeatureCollection) => {
    this.geojsonData = geojson;
    setTimeout(() => {
      if (this.mapaComponent) {
        this.mapaComponent.cargarGeoJSON(geojson);
      }
    }, 100);
  }, () => {
    this.snackBar.open('Error al cargar el mapa', 'cerrar', { duration: 2000 });
  });
  //obtiene el fatureColletion desde el backend  y lo pasa al mapacomponent para remderizar el mapa
}


seleccionarComunidad(id: string): void {
    const comunidad = this.comunidades.find(c => c.id === id);
    if (comunidad) {
      this.comunidadSeleccionada = comunidad;
      this.formGroup.patchValue({ comunidad_id: comunidad.id });
      this.snackBar.open(`Comunidad "${comunidad.nombre}" seleccionada`, 'Cerrar', { duration: 2000 });
    }
  }
//busca las comunidades  seleccionadas  en la lista  las guarda en comunidadeselecionadad 
//actualiza el formulario con si id  y muestra sanackbar sms

}
import { Component, inject, OnInit } from '@angular/core';
import { ComunidadService } from './../../services/comunidad';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar,MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-comunidad',
  imports: [    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule],
  templateUrl: './comunidad.html',
  styleUrl: './comunidad.scss',
})
export class ComunidadformComponent implements OnInit {

  private comunidadService = inject(ComunidadService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private snackBar = inject(MatSnackBar);

  nombre = '';
  parroquia = '';
  canton = '';
  latitud = 0;
  longitud = 0;
  esEdicion = false;
  idComunidad ='';
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if(id){
      this.esEdicion=true;
      this.idComunidad=id;
      this.cargarComunidad();

    }
  }

cargarComunidad (): void {
  this.comunidadService.getById(this.idComunidad).subscribe({
    next: (data)=>{
      this.nombre = data.nombre;
      this.parroquia = data.parroquia;
      this.canton = data.canton;
      this.latitud = data.latitud;
      this.longitud = data.longitud;

    },
    error:()=> this.snackBar.open('error al cargar comunidad', 'cerrar',{duration:2000})

  });

}

  guardar(): void {
    if (!this.nombre.trim()) {
      this.snackBar.open('El nombre es obligatorio', 'Cerrar', { duration: 2000 });
      return;
    }
    if (this.latitud < -90 || this.latitud > 90) {
      this.snackBar.open('Latitud inválida', 'Cerrar', { duration: 2000 });
      return;
    }
    if (this.longitud < -180 || this.longitud > 180) {
      this.snackBar.open('Longitud inválida', 'Cerrar', { duration: 2000 });
      return;
    }

    const data = { 
      nombre: this.nombre, 
      parroquia: this.parroquia, 
      canton: this.canton, 
      latitud: this.latitud, 
      longitud: this.longitud 
    };
    const request = this.esEdicion ? this.comunidadService.update(this.idComunidad, data) : this.comunidadService.create(data);
    request.subscribe({
      next: () => {
        this.snackBar.open(this.esEdicion ? 'Comunidad actualizada' : 'Comunidad creada', 'Cerrar', { duration: 2000 });
        this.router.navigate(['/dashboard']);
      },
      error: () => this.snackBar.open('Error al guardar', 'Cerrar', { duration: 2000 })
    });
  }
}

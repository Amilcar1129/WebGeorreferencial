import { Component, inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { FamiliaService } from '../../services/familia';
import { ComunidadService } from '../../services/comunidad';
import { Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Familia } from '../../Interfaces';
import { Comunidad } from './../../Interfaces/comunidad';

@Component({
  selector: 'app-familiaslist',
  imports: [MatCardModule,MatButtonModule,MatIconModule, MatSnackBarModule, CommonModule],
  templateUrl: './familiaslist.html',
  styleUrl: './familiaslist.scss',
})
export class FamiliaslistComponent implements OnInit { 

  private familiaService = inject(FamiliaService);
  private comunidadService = inject(ComunidadService);
  private router = inject (Router);
  private snackBar = inject(MatSnackBar);

  familias: Familia[] = [];
  mapaComunidades = new Map<string, Comunidad>();


  ngOnInit(): void {
    this.cargarComunidades();
  }

  cargarComunidades(): void{
   this.comunidadService.getAll().subscribe({
    next: (comunidades)=>{
      comunidades.forEach(c => this.mapaComunidades.set(c.id!, c));
      this.cargarFamilias();
    },
     error:() => this.snackBar.open('Error al cargar las comunidades', 'cerrar', {duration:2000})
  
   });
  }

  cargarFamilias():void {
    this.familiaService.getAll().subscribe({
      next: (data) => this.familias = data,
      error:() => this.snackBar.open('Error al cargar familias', 'cerrar', {duration: 2000})
    });
  }
  obtenerNombreComunidad(ComunidadId: string): string {
    return this.mapaComunidades.get(ComunidadId)?.nombre || 'Desconocida'
  }

  verDetalle(id: string): void {
    this.router.navigate(['/familia', id]);

  }

  eliminarFamilia(id: string, nombreJefe:string):void {
    if(confirm(`eliminar la familia de ${nombreJefe}?`)){
      this.familiaService.delete(id).subscribe({
        next:() => {
          this.snackBar.open('familia eliminada','cerrar',{duration:2000});
          this.cargarFamilias();
        },
        error: ()=> this.snackBar.open('Error al eliminar','cerrar',{duration:2000})


      });
    
    }
  }

}



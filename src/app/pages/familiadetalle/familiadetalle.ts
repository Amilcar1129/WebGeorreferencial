import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule} from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
import { FamiliaService } from '../../services/familia';
import { MatSnackBar,MatSnackBarModule  } from '@angular/material/snack-bar';
import { RespuestaFamiliaCompleta } from '../../Interfaces';

@Component({
  selector: 'app-familiadetalle',
  imports: [CommonModule, MatCardModule,MatIconModule, MatTableModule, MatSnackBarModule ],
  templateUrl: './familiadetalle.html',
  styleUrl: './familiadetalle.scss',
})
export class FamiliadetalleComponent implements OnInit {
  private familiaService = inject(FamiliaService);
  private route = inject(ActivatedRoute);
  private snackBar = inject(MatSnackBar);
// para pedir al backend los datos completos de fgamilia , - para leer parametros dela URL 
// para mostrar notificaciones tipo toast 

  data: RespuestaFamiliaCompleta | null = null;
  columnasCultivos =['tipo_cultivo', 'hectareas', 'sistema_riego', 'produccion_kg'];
  ColumnasAnimales = [ 'tipo_animal', 'cantidad', 'produccion_litros', 'destino'];
//data guarda la respuesta completa de la familia  (incluye socioeconomicos,agro y pecuarios)
// defines las columnas que se mostraan en la tabla cultivos y animales


ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');
  if(id) this.cargarDetalle(id);
  //al iniciar el componente obtiene el ID de la familia desde la URL, si esxiste llama a cargardetalles para traer inform...
}

cargarDetalle(id: string):void{
  this.familiaService.getCompleta(id).subscribe({
    next : (data) => this.data = data,
    error: () => this.snackBar.open ('Error alo cargar los datos' , 'cerrar', {duration: 2000})
// llama al servicio para obtener la familia completa 
//si es exitosa guarda los datos en this .data y si es error muesta un snackBar con sms error

  });
}

}

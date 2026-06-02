import { Component, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FamiliaService } from '../../services/familia';
import { AgropecuarioService } from '../../services/agropecuario';
import { PecuarioService } from '../../services/pecuario';
import { SocioeconomicoService } from './../../services/socioeconomico';
import { Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule  } from '@angular/material/snack-bar';
import { MatStepperModule, MatStepper } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule} from '@angular/material/card';
import { FamiliaformComponent } from './steps/familiaform/familiaform';
import { SocioeconomicoformComponent } from './steps/socioeconomicoform/socioeconomicoform';
import { AgropecuarioformComponent } from './steps/agropecuarioform/agropecuarioform';
import { PecuarioformComponent } from './steps/pecuarioform/pecuarioform';
import { Agropecuario, Pecuario } from '../../Interfaces';
import { forkJoin, lastValueFrom } from 'rxjs';
import { FormGroup } from '@angular/forms';


@Component({
  selector: 'app-familia-stepper',
  standalone: true,
  imports: [    CommonModule,
    MatStepperModule,
    MatButtonModule,
    MatSnackBarModule,
    MatCardModule,
    FamiliaformComponent,
    SocioeconomicoformComponent,
    AgropecuarioformComponent,
    PecuarioformComponent],
  templateUrl: './familia-stepper.html',
  styleUrl: './familia-stepper.scss',
})
export class FamiliaStepperComponent {
  @ViewChild('stepper') stepper !: MatStepper;

  @ViewChild('step1Component') step1Component!: FamiliaformComponent;
  @ViewChild('step2Component') step2Component!: SocioeconomicoformComponent;
  @ViewChild('step3Component') step3Component!: AgropecuarioformComponent;
  @ViewChild('step4Component') step4Component!: PecuarioformComponent;

  private familiaService = inject(FamiliaService);
  private socioService = inject(SocioeconomicoService);
  private agroService = inject(AgropecuarioService);
  private pecuService = inject(PecuarioService);
  private router  = inject(Router);
  private snackBar = inject(MatSnackBar);

  formFamilia = new FormGroup({});
  formSocio = new FormGroup({});
  formAgro = new FormGroup({});
  formPecu = new FormGroup({});

  async onSubmit(): Promise<void> {
    if (this.step1Component.formGroup.invalid) {
      this.snackBar.open('Complete correctamente los datos de la familia', 'Cerrar', { duration: 3000 });
      this.stepper.selectedIndex = 0;
      return;
    }

      const datosFamilia = this.step1Component.formGroup.value;
      const datosSocio = this.step2Component.formGroup.value;
      const cultivos: Agropecuario[] = this.step3Component.formGroup.value.cultivos || [];
      const animales: Pecuario[] = this.step4Component.formGroup.value.animales || [];

     this.snackBar.open('registrando familia .....','Cerrar',{
      duration: 0
    });

    try{
      //crear familia
      const familia = await lastValueFrom(this.familiaService.create(datosFamilia));
      const familiaId = familia.id!;

      //guardar socioeconomico si tiene datos
      const tieneSocio = datosSocio.ingresos_mensuales || datosSocio.nivel_educativo|| datosSocio.fuente_ingresos||(datosSocio.acceso_servicios?.length > 0);
      if (tieneSocio) await lastValueFrom(this.socioService.upsert(familiaId,datosSocio));
      
      // guardar cultivos 
      const cultivosFiltrados = cultivos.filter(c => c.tipo_cultivo && c.hectareas > 0);
      const cultivosObs = cultivosFiltrados.map(c => this.agroService.create(familiaId, c));
      if (cultivosObs.length) await lastValueFrom(forkJoin(cultivosObs));

      //guardar animales 
      const animalesFiltrados = animales.filter(a => a.tipo_animal && a.cantidad > 0);
      const animalesObs = animalesFiltrados.map(a => this.pecuService.create(familiaId, a));
      if (animalesObs.length) await lastValueFrom(forkJoin(animalesObs));

        this.snackBar.dismiss();
        this.snackBar.open(' Familia registrada correcatamente', 'Cerrar', {
          duration: 3000
        });
        this.router.navigate(['/familias']);

    }

    catch (error){
      console.error(error);
      this.snackBar.dismiss();
      this.snackBar.open('Error al registrar la familia', 'Cerrar', {
        duration : 5000
      });
    }
     
  }

}


import { Routes } from '@angular/router';
import {AuthGuard} from "./guards/auth.guard";
//import {AdminGuard} from "./guards/admin.guard";
import {LoginComponent} from "./pages/login/login";
import {DashboardComponent} from "./pages/dashboard/dashboard";
import { ComunidadformComponent } from './pages/comunidad/comunidad';
import { FamiliaslistComponent } from './pages/familiaslist/familiaslist';
import { FamiliaStepperComponent } from './pages/familia-stepper/familia-stepper';
import { FamiliadetalleComponent } from './pages/familiadetalle/familiadetalle';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path : 'comunidad/nueva', component: ComunidadformComponent, canActivate: [AuthGuard] },
  {path : 'comunidad/editar/:id', component: ComunidadformComponent, canActivate: [AuthGuard]},
  { path: 'familias', component: FamiliaslistComponent, canActivate: [AuthGuard] },
  { path : 'familia/nueva', component:  FamiliaStepperComponent,canActivate: [AuthGuard]},
  { path  : 'familia/:id', component: FamiliadetalleComponent, canActivate: [AuthGuard]},
  //{ path: 'admin', component: AdminComponent, canActivate: [AuthGuard, AdminGuard] },
  

  
  
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path : '**', redirectTo: '/dashboard'}
];

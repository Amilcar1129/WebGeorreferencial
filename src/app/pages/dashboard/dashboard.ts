import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-dashboard',
  imports: [MatCardModule, CommonModule],
  templateUrl:'./dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent {

}

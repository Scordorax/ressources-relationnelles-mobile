import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/auth.service';
import {
  IonContent, IonTabBar, IonTabButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personCircleOutline, documentText, layers,
  people, barChart, grid
} from 'ionicons/icons';

@Component({
  selector: 'app-super-admin-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, CommonModule,
            IonContent, IonTabBar, IonTabButton, IonIcon],
  templateUrl: './super-admin-layout.component.html',
  styleUrl:    './super-admin-layout.component.scss'
})
export class SuperAdminLayoutComponent {
  auth = inject(AuthService);
  router = inject(Router);
  user = this.auth.currentUser;
  isSuperAdmin = this.auth.isSuperAdmin;

  constructor() {
    addIcons({ personCircleOutline, documentText, layers, people, barChart, grid });
  }
}

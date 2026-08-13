import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/auth.service';
import {
  IonContent,
  IonTabBar,
  IonTabButton,
  IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { documentText, layers, people, barChart, grid, home } from 'ionicons/icons';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, CommonModule,
            IonContent, IonTabBar, IonTabButton, IonIcon],
  templateUrl: './admin-layout.component.html',
  styleUrl:    './admin-layout.component.scss'
})
export class AdminLayoutComponent {
  auth   = inject(AuthService);
  router = inject(Router);

  user = this.auth.currentUser;

  isSuperAdmin = this.auth.isSuperAdmin;
  isAdmin      = this.auth.isAdmin;

  constructor() {
    addIcons({ documentText, layers, people, barChart, grid, home });
  }
}

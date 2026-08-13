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
import { documentText, chatbubbleEllipses, grid, home } from 'ionicons/icons';

@Component({
    selector: 'app-moderator-layout',
    standalone: true,
    imports: [RouterLink, RouterLinkActive, RouterOutlet, CommonModule,
              IonContent, IonTabBar, IonTabButton, IonIcon],
    templateUrl: './moderator-layout.component.html',
    styleUrl: './moderator-layout.component.scss'
})
export class ModeratorLayoutComponent {
    auth = inject(AuthService);
    router = inject(Router);

    user = this.auth.currentUser;

    constructor() {
        addIcons({ documentText, chatbubbleEllipses, grid, home });
    }
}

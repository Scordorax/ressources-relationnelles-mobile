import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { AuthService } from '../../../core/auth/auth.service';
import { FranceConnectService } from '../../../core/auth/france-connect.service';


@Component({
  selector: 'app-france-connect-callback',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
<ion-content class="callback-container">

  @if (loading) {
    <div class="callback-content">
      <ion-text>
        <p>Connexion via FranceConnect en cours...</p>
      </ion-text>

      <ion-spinner name="crescent"></ion-spinner>
    </div>
  }

  @if (error) {
    <div class="callback-content">
      <ion-text color="danger">
        <p>{{ error }}</p>
      </ion-text>

      <ion-button (click)="goToLogin()">
        Retour à la connexion
      </ion-button>
    </div>
  }

</ion-content>
  `
})
export class FranceConnectCallbackComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fc = inject(FranceConnectService);
  private auth = inject(AuthService);

  loading = true;
  error: string | null = null;

  ngOnInit() {
    const code = this.route.snapshot.queryParamMap.get('code');
    const state = this.route.snapshot.queryParamMap.get('state');

    if (!code || !state) {
      this.error = 'Paramètres de callback manquants.';
      this.loading = false;
      return;
    }

    this.fc.handleCallback(code, state).subscribe({
      next: (res) => {
        // Met à jour le signal auth global
        this.auth.currentUser.set(res.user);

        // Redirige vers le dashboard citoyen
        this.router.navigate(['/citizen/dashboard']);
      },
      error: (err) => {
        this.error = err?.error?.error ?? 'Échec de la connexion FranceConnect.';
        this.loading = false;
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/auth/login']);
  }
}

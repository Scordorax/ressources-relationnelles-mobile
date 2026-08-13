import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
  auth   = inject(AuthService);
  user   = this.auth.currentUser;

  editing = signal(false);
  editFullName = '';

  startEdit() {
    const u = this.user();
    this.editFullName = `${u?.firstname ?? ''} ${u?.lastname ?? ''}`.trim();
    this.editing.set(true);
  }

  cancelEdit() {
    this.editing.set(false);
  }

  saveEdit() {
    // Appel API pour mettre à jour le profil
    this.editing.set(false);
  }

  getInitial(): string {
    return this.user()?.firstname?.charAt(0).toUpperCase() ?? '?';
  }

  getFullName(): string {
    const u = this.user();
    return u ? `${u.firstname} ${u.lastname}` : '';
  }

  getRoleLabel(): string {
    const roles = this.user()?.roles ?? [];
    if (roles.includes('ROLE_SUPER_ADMIN')) return 'Super Admin';
    if (roles.includes('ROLE_ADMIN'))       return 'Administrateur';
    if (roles.includes('ROLE_MODERATOR'))   return 'Modérateur';
    return 'Citizen';
  }
}

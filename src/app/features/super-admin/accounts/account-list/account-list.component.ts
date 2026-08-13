import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { Account } from '../../../../core/models/account.model';
import { UserRole } from '../../../../core/models/user.model';
import { SuperAdminService } from '../../../../core/services/super-admin.service';

@Component({
  standalone: true,
  selector: 'app-account-list',
  templateUrl: './account-list.component.html',
  styleUrls: ['./account-list.component.scss'],
  imports: [CommonModule, FormsModule, RouterModule, IonicModule]
})
export class AccountListComponent implements OnInit {

  accounts   = signal<Account[]>([]);
  search     = '';
  roleFilter = signal<'ALL' | UserRole>('ALL');
  loading    = signal(true);
  toast      = signal<{ msg: string; type: 'success' | 'error' } | null>(null);
  selectedRole: 'ALL' | UserRole = 'ALL';

  readonly ROLE_OPTIONS: { value: 'ALL' | UserRole; label: string }[] = [
    { value: 'ALL',              label: 'Tous les rôles' },
    { value: 'ROLE_USER',        label: 'Citoyen' },
    { value: 'ROLE_MODERATOR',   label: 'Modérateur' },
    { value: 'ROLE_ADMIN',       label: 'Administrateur' },
    { value: 'ROLE_SUPER_ADMIN', label: 'Super Admin' },
  ];

  constructor(private service: SuperAdminService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.service.getAccounts().subscribe((res: any) => {
      const list: Account[] = Array.isArray(res) ? res : Object.values(res ?? {});
      this.accounts.set(list);
      this.loading.set(false);
    });
  }

  filtered = computed(() => {
    const q = this.search.toLowerCase();
    return this.accounts().filter(a =>
      (this.roleFilter() === 'ALL' || a.roles.includes(this.roleFilter() as UserRole)) &&
      (a.firstname.toLowerCase().includes(q) ||
       a.lastname.toLowerCase().includes(q) ||
       a.email.toLowerCase().includes(q))
    );
  });

  onRoleFilterChange(event: any) {
    this.roleFilter.set(event.detail.value);
  }

  changeRole(acc: Account, event: any) {
    const role = event.detail.value as UserRole;
    this.service.changeRole(acc.id, role).subscribe(() => {
      this.load();
      this.showToast('Rôle mis à jour', 'success');
    });
  }

  delete(acc: Account) {
    if (!confirm(`Supprimer le compte de ${acc.firstname} ${acc.lastname} ?`)) return;
    this.service.deleteAccount(acc.id).subscribe(() => {
      this.accounts.update(list => list.filter(a => a.id !== acc.id));
      this.showToast('Compte supprimé', 'success');
    });
  }

  getInitial(a: Account): string {
    return (a.firstname?.[0] ?? '').toUpperCase() + (a.lastname?.[0] ?? '').toUpperCase();
  }

  getRoleLabel(role: string): string {
    if (role === 'ROLE_SUPER_ADMIN') return 'Super Admin';
    if (role === 'ROLE_ADMIN')       return 'Admin';
    if (role === 'ROLE_MODERATOR')   return 'Modérateur';
    return 'Citoyen';
  }

  getRoleBadgeClass(role: string): string {
    if (role === 'ROLE_SUPER_ADMIN') return 'role--purple';
    if (role === 'ROLE_ADMIN')       return 'role--blue';
    if (role === 'ROLE_MODERATOR')   return 'role--orange';
    return 'role--gray';
  }

  private showToast(msg: string, type: 'success' | 'error') {
    this.toast.set({ msg, type });
    setTimeout(() => this.toast.set(null), 3000);
  }
}

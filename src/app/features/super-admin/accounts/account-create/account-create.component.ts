import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { SuperAdminService } from '../../../../core/services/super-admin.service';
import { UserRole } from '../../../../core/models/user.model';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, IonicModule],
  selector: 'app-account-create',
  templateUrl: './account-create.component.html',
  styleUrls: ['./account-create.component.scss']
})
export class AccountCreateComponent {

  form = {
    firstname: '',
    lastname:  '',
    email:     '',
    password:  '',
    roles:     'ROLE_USER' as UserRole
  };

  loading = false;
  success = false;

  constructor(
    private service: SuperAdminService,
    private router:  Router
  ) {}

  submit() {
    if (!this.form.firstname || !this.form.lastname || !this.form.email || !this.form.password) return;
    this.loading = true;

    const payload = {
      firstname: this.form.firstname,
      lastname:  this.form.lastname,
      email:     this.form.email,
      password:  this.form.password,
      role:      this.form.roles
    };

    this.service.createAccount(payload).subscribe({
      next: () => {
        this.loading = false;
        this.success = true;
        setTimeout(() => this.router.navigate(['/superadmin/accounts']), 1500);
      },
      error: () => { this.loading = false; }
    });
  }
}

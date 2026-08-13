import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserRole } from '../models/user.model';
import { PlatformStatistics } from '../models/statistics.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class StatService {
  private http = inject(HttpClient);
  private API  = `${environment.apiUrl}`;

 getStats() { return this.http.get<PlatformStatistics>(`${this.API}/stats`); }
}

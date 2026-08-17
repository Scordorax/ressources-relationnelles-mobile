import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { ResourceService } from '../../../core/services/resource.service';
import { CategoryService } from '../../../core/services/category.service';
import { AuthService } from '../../../core/auth/auth.service';
import { Resource } from '../../../core/models/resource.model';
import { Category } from '../../../core/models/category.model';
import { PlatformStatistics } from '../../../core/models/statistics.model';
import { StatService } from '../../../core/services/stat.service';
import { addIcons } from 'ionicons';
import {
  searchOutline, eyeOutline, bookOutline, peopleOutline,
  trendingUpOutline, bulbOutline, hardwareChipOutline,
  leafOutline, schoolOutline, musicalNotesOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule, IonicModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private resourceSvc = inject(ResourceService);
  private categorySvc = inject(CategoryService);
  private statsService = inject(StatService);
  private router = inject(Router);
  auth = inject(AuthService);

  stats: PlatformStatistics = {
    total_resources: 0,
    total_users: 0,
    pending: 0,
    published: 0,
    categories: 0
  };

  searchQuery = '';
  popularResources = signal<Resource[]>([]);
  categories = signal<Category[]>([]);

  constructor() {
    addIcons({
      searchOutline, eyeOutline, bookOutline, peopleOutline,
      trendingUpOutline, bulbOutline, hardwareChipOutline,
      leafOutline, schoolOutline, musicalNotesOutline
    });
  }

  // Icônes par catégorie (noms valides Ionicons v7)
  categoryIcons: Record<string, string> = {
    'Démocratie':   'book-outline',
    'Méthodologie': 'people-outline',
    'Finances':     'trending-up-outline',
    'Inspiration':  'bulb-outline',
    'Technologie':  'hardware-chip-outline',
    'Environnement':'leaf-outline',
    'Éducation':    'school-outline',
    'Culture':      'musical-notes-outline',
  };

  ngOnInit() {
    this.statsService.getStats().subscribe(data => { this.stats = data; });
    this.resourceSvc.getAll().subscribe(r => this.popularResources.set(r.slice(0, 3)));
    this.categorySvc.getAll().subscribe(c => this.categories.set(c));
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/resources'], {
        queryParams: { search: this.searchQuery.trim() }
      });
    }
  }

  onSearchKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter') this.onSearch();
  }

  getTypeBadgeClass(type: string): string {
    const map: Record<string, string> = {
      video: 'badge--purple',
      article: 'badge--blue',
      guide: 'badge--green',
      podcast: 'badge--orange',
      document: 'badge--green',
    };
    return map[type] ?? 'badge--blue';
  }

  getTypeIcon(type: string): string {
    const map: Record<string, string> = {
      video: '▶',
      article: '📄',
      guide: '📄',
      podcast: '🎙',
      document: '📄',
    };
    return map[type] ?? '📄';
  }

  getTypeLabel(type: string): string {
    const map: Record<string, string> = {
      video: 'Video', article: 'Article',
      guide: 'Guide', podcast: 'Podcast', document: 'Document',
    };
    return map[type] ?? type;
  }
}

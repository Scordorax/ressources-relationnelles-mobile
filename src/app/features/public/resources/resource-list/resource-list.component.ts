import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { IonModal } from '@ionic/angular';


import { ResourceService } from '../../../../core/services/resource.service';
import { CategoryService } from '../../../../core/services/category.service';
import { Resource, ResourceType } from '../../../../core/models/resource.model';
import { Category } from '../../../../core/models/category.model';

@Component({
  selector: 'app-resource-list',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule, IonicModule],
  templateUrl: './resource-list.component.html',
  styleUrls: ['./resource-list.component.scss']
})
export class ResourceListComponent implements OnInit {

  private resourceSvc = inject(ResourceService);
  private categorySvc = inject(CategoryService);
  private route = inject(ActivatedRoute);

  resources = signal<Resource[]>([]);
  categories = signal<Category[]>([]);

  searchQuery = '';
  selectedTypes: ResourceType[] = [];
  selectedCats: number[] = [];

  /* =========================
     TYPES
  ========================= */

  readonly TYPES: { value: ResourceType; label: string }[] = [
    { value: 'article', label: 'Article' },
    { value: 'video', label: 'Vidéo' },
    { value: 'guide', label: 'Document' },
    { value: 'activity', label: 'Podcast' },
  ];

  typeActionSheetButtons: any[] = [];
  categoryActionSheetButtons: any[] = [];

  /* =========================
     INIT
  ========================= */

  ngOnInit() {

    this.route.queryParams.subscribe(p => {
      if (p['search']) this.searchQuery = p['search'];
      if (p['categoryId']) this.selectedCats = [+p['categoryId']];
      this.loadResources();
    });

    this.categorySvc.getAll().subscribe(c => {
      this.categories.set(c);
      this.buildCategoryActionSheet();
    });

    this.buildTypeActionSheet();
  }

  /* =========================
     LOAD
  ========================= */

  loadResources() {
    this.resourceSvc.getAll({
      search: this.searchQuery || undefined,
      type: this.selectedTypes[0],
    }).subscribe(r => this.resources.set(r));
  }

  /* =========================
     FILTERS (UI)
  ========================= */

  get filteredResources(): Resource[] {
    return this.resources().filter(r => {

      const matchSearch =
        !this.searchQuery ||
        r.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        r.content.toLowerCase().includes(this.searchQuery.toLowerCase());

      const matchType =
        this.selectedTypes.length === 0 ||
        this.selectedTypes.includes(r.type as ResourceType);

      const matchCat =
        this.selectedCats.length === 0 ||
        (r.category && this.selectedCats.includes(r.category.id));

      return matchSearch && matchType && matchCat;
    });
  }

  /* =========================
     TOGGLES
  ========================= */

  toggleType(type: ResourceType) {
    const idx = this.selectedTypes.indexOf(type);
    if (idx >= 0) this.selectedTypes.splice(idx, 1);
    else this.selectedTypes.push(type);

    this.loadResources();
  }

  toggleCat(id: number) {
    const idx = this.selectedCats.indexOf(id);
    if (idx >= 0) this.selectedCats.splice(idx, 1);
    else this.selectedCats.push(id);

    this.loadResources();
  }

  isTypeSelected(type: ResourceType) {
    return this.selectedTypes.includes(type);
  }

  isCatSelected(id: number) {
    return this.selectedCats.includes(id);
  }

  /* =========================
     ACTION SHEETS
  ========================= */

  private buildTypeActionSheet() {
    this.typeActionSheetButtons = this.TYPES.map(t => ({
      text: `${this.isTypeSelected(t.value) ? '✓ ' : ''}${t.label}`,
      handler: () => this.toggleType(t.value)
    }));
  }

  private buildCategoryActionSheet() {
    this.categoryActionSheetButtons = this.categories().map(cat => ({
      text: `${this.isCatSelected(cat.id) ? '✓ ' : ''}${cat.name}`,
      handler: () => this.toggleCat(cat.id)
    }));
  }

  /* =========================
     UI HELPERS
  ========================= */

  getBadgeClass(type: string) {
    const map: Record<string, string> = {
      video: 'badge--purple',
      article: 'badge--blue',
      guide: 'badge--green',
      activity: 'badge--orange'
    };
    return map[type] ?? 'badge--blue';
  }

  getTypeLabel(type: string) {
    const map: Record<string, string> = {
      video: 'Vidéo',
      article: 'Article',
      guide: 'Document',
      activity: 'Podcast'
    };
    return map[type] ?? type;
  }

  @ViewChild(IonModal) modal!: IonModal;


closeModal(modal: IonModal) {
  modal.dismiss();
}
}

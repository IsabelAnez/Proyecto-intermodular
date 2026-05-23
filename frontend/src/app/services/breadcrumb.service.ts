import { Injectable, signal } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class BreadcrumbService {
  items = signal<MenuItem[]>([]);

  setBreadcrumbs(breadcrumbs: MenuItem[]) {
    this.items.set(breadcrumbs);
  }
}

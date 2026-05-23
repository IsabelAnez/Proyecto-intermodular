import { Component, ChangeDetectionStrategy, inject, signal, computed, effect, DestroyRef } from '@angular/core';
import { AnimalService } from '../../services/animal.service';
import { Select } from 'primeng/select';
import { Button } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BreadcrumbService } from '../../services/breadcrumb.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Animal } from '../../models/animal.model';
import { AnimalCardComponent } from '../../components/animal-card/animal-card.component';
import { differenceInMonths } from 'date-fns';


@Component({
  selector: 'app-catalog',
  imports: [Select, Button, FormsModule, AnimalCardComponent],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class CatalogComponent {
  private animalService = inject(AnimalService);
  public router = inject(Router);
  private breadcrumbService = inject(BreadcrumbService);
  private destroyRef = inject(DestroyRef);

  constructor() {
    this.breadcrumbService.setBreadcrumbs([
      { label: 'Inicio', routerLink: '/' },
      { label: 'Nuestros animales', routerLink: '/animals' }
    ]);

    effect(() => {
      const filters = {
        species: this.speciesFilter() || undefined,
        size: this.sizeFilter() || undefined,
      };
      const ageRange = this.ageFilter();
      const genderValue = this.genderFilter();

      this.animalService.getAnimals(filters).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(animals => {
        let filtered = animals;
        if (ageRange) {
          const now = new Date();
          filtered = filtered.filter(a => {
            const months = differenceInMonths(now, new Date(a.birthDate));
            switch (ageRange) {
              case '0-1': return months < 12;
              case '1-3': return months >= 12 && months < 36;
              case '3-7': return months >= 36 && months < 84;
              case '7+': return months >= 84;
              default: return true;
            }
          });
        }
        if (genderValue) {
          filtered = filtered.filter(a => a.gender === genderValue);
        }
        this.filteredAnimals.set(filtered);
      });
    });
  }

  filteredAnimals = signal<Animal[]>([]);

  speciesOptions = [
    { label: 'Perro', value: 'dog' },
    { label: 'Gato', value: 'cat' }
  ];

  sizeOptions = [
    { label: 'Pequeño', value: 'small' },
    { label: 'Mediano', value: 'medium' },
    { label: 'Grande', value: 'large' }
  ];

  ageOptions = [
    { label: 'Cachorro / Gatito (0 - 1 año)', value: '0-1' },
    { label: 'Joven (1 - 3 años)', value: '1-3' },
    { label: 'Adulto (3 - 7 años)', value: '3-7' },
    { label: 'Senior (más de 7 años)', value: '7+' }
  ];

  genderOptions = [
    { label: 'Macho', value: 'male' },
    { label: 'Hembra', value: 'female' }
  ];

  speciesFilter = signal<string | null>(null);
  sizeFilter = signal<string | null>(null);
  ageFilter = signal<string | null>(null);
  genderFilter = signal<string | null>(null);

  activeFilters = computed(() => {
    const filters = [];
    if (this.speciesFilter()) {
      const label = this.speciesOptions.find(o => o.value === this.speciesFilter())?.label;
      if (label) filters.push({ type: 'species', label: `Especie: ${label}` });
    }
    if (this.sizeFilter()) {
      const label = this.sizeOptions.find(o => o.value === this.sizeFilter())?.label;
      if (label) filters.push({ type: 'size', label: `Tamaño: ${label}` });
    }
    if (this.ageFilter()) {
      const label = this.ageOptions.find(o => o.value === this.ageFilter())?.label;
      if (label) filters.push({ type: 'age', label: `Edad: ${label}` });
    }
    if (this.genderFilter()) {
      const label = this.genderOptions.find(o => o.value === this.genderFilter())?.label;
      if (label) filters.push({ type: 'gender', label: `Género: ${label}` });
    }
    return filters;
  });

  removeFilter(type: string) {
    if (type === 'species') this.speciesFilter.set(null);
    if (type === 'size') this.sizeFilter.set(null);
    if (type === 'age') this.ageFilter.set(null);
    if (type === 'gender') this.genderFilter.set(null);
  }

  clearFilters() {
    this.speciesFilter.set(null);
    this.sizeFilter.set(null);
    this.ageFilter.set(null);
    this.genderFilter.set(null);
  }

  sociabilityLabel(score: number): string {
    if (score <= 1) return 'Tímido';
    if (score === 2) return 'Reservado';
    if (score === 3) return 'Amigable';
    if (score === 4) return 'Social';
    return 'Muy sociable';
  }
}

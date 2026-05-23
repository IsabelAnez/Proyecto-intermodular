import { Component, input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Animal } from '../../models/animal.model';
import { Button } from 'primeng/button';
import { differenceInMonths } from 'date-fns';

@Component({
  selector: 'app-animal-card',
  imports: [Button],
  templateUrl: './animal-card.component.html',
  styleUrl: './animal-card.component.css',
})
export class AnimalCardComponent {
  animal = input.required<Animal>()
  private router = inject(Router)

  navigateToDetail() {
    this.router.navigate(['/animals', this.animal().id]);
  }

  speciesLabel(species: string): string {
    return species === 'dog' ? 'Perro' : 'Gato';
  }

  genderLabel(gender: string): string {
    return gender === 'male' ? 'Macho' : 'Hembra';
  }

  ageLabel(birthDate: string): string {
    const months = differenceInMonths(new Date(), new Date(birthDate));
    if (months < 12) return `${months} meses`;
    const years = Math.floor(months / 12);
    const remaining = months % 12;
    if (remaining === 0) return `${years} año${years > 1 ? 's' : ''}`;
    return `${years} año${years > 1 ? 's' : ''} y ${remaining} mes${remaining > 1 ? 'es' : ''}`;
  }

  sizeLabel(size: string): string {
    const sizes: Record<string, string> = {
      small: 'Pequeño',
      medium: 'Mediano',
      large: 'Grande'
    };
    return sizes[size] ?? size;
  }

  sociabilityLabel(score: number): string {
    if (score <= 1) return 'Tímido';
    if (score === 2) return 'Reservado';
    if (score === 3) return 'Amigable';
    if (score === 4) return 'Social';
    return 'Muy sociable';
  }

  speciesIcon(species: string): string {
    return species === 'dog' ? 'fa-solid fa-dog' : 'fa-solid fa-cat';
  }
}

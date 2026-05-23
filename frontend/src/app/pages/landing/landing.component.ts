import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { AnimalService } from '../../services/animal.service';
import { EventService } from '../../services/event.service';
import { Button } from 'primeng/button';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { BreadcrumbService } from '../../services/breadcrumb.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Animal } from '../../models/animal.model';
import { Event } from '../../models/event.model';
import { differenceInMonths } from 'date-fns';

@Component({
  selector: 'app-landing',
  imports: [Button, DatePipe],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class LandingComponent {
  private animalService = inject(AnimalService);
  private eventService = inject(EventService);
  public router = inject(Router);
  private breadcrumbService = inject(BreadcrumbService);

  featuredAnimals = signal<Animal[]>([]);
  upcomingEvents = signal<Event[]>([]);

  constructor() {
    this.breadcrumbService.setBreadcrumbs([]);

    this.animalService.getAnimals().pipe(takeUntilDestroyed()).subscribe(animals => {
      this.featuredAnimals.set(animals.slice(0, 3));
    });

    this.eventService.getEvents().pipe(takeUntilDestroyed()).subscribe(events => {
      this.upcomingEvents.set(events.slice(0, 3));
    });
  }

  sociabilityLabel(score: number): string {
    if (score <= 1) return 'Tímido';
    if (score === 2) return 'Reservado';
    if (score === 3) return 'Amigable';
    if (score === 4) return 'Social';
    return 'Muy sociable';
  }

  genderLabel(gender: string): string {
    return gender === 'male' ? 'Macho' : 'Hembra';
  }

  ageLabel(birthDate: string): string {
    if (!birthDate) return '';
    const months = differenceInMonths(new Date(), new Date(birthDate));
    if (months < 12) return `${months} meses`;
    const years = Math.floor(months / 12);
    const remaining = months % 12;
    if (remaining === 0) return `${years} año${years > 1 ? 's' : ''}`;
    return `${years} año${years > 1 ? 's' : ''} y ${remaining} mes${remaining > 1 ? 'es' : ''}`;
  }

  speciesLabel(species: string): string {
    return species === 'dog' ? 'Perro' : 'Gato';
  }

  sizeLabel(size: string): string {
    const sizes: Record<string, string> = {
      small: 'Pequeño',
      medium: 'Mediano',
      large: 'Grande'
    };
    return sizes[size] ?? size;
  }
}

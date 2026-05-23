import { Component, ChangeDetectionStrategy, inject, signal, DestroyRef } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { BreadcrumbService } from '../../services/breadcrumb.service';
import { AnimalService } from '../../services/animal.service';
import { EventService } from '../../services/event.service';
import { AppointmentService } from '../../services/appointment.service';
import { Animal } from '../../models/animal.model';
import { Event } from '../../models/event.model';
import { Appointment } from '../../models/appointment.model';
import { AdoptionService } from '../../services/adoption.service';
import { AdoptionRequest } from '../../models/adoption-request.model';

import { TabsModule } from 'primeng/tabs';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { Select } from 'primeng/select';
import { Tag } from 'primeng/tag';
import { DatePipe } from '@angular/common';
import { TooltipModule } from 'primeng/tooltip';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-admin',
  imports: [
    ReactiveFormsModule, FormsModule,
    TabsModule, TableModule, Button, Dialog, InputText, Textarea, Select, Tag,
    DatePipe, TooltipModule
  ],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class AdminComponent {
  private breadcrumbService = inject(BreadcrumbService);
  private animalService = inject(AnimalService);
  private eventService = inject(EventService);
  private appointmentService = inject(AppointmentService);
  private adoptionService = inject(AdoptionService);
  private destroyRef = inject(DestroyRef);
  private messageService = inject(MessageService);

  animals = signal<Animal[]>([]);
  events = signal<Event[]>([]);
  appointments = signal<Appointment[]>([]);
  adoptionRequests = signal<AdoptionRequest[]>([]);

  animalDialog = signal(false);
  editingAnimal = signal<Partial<Animal> | null>(null);

  eventDialog = signal(false);
  editingEvent = signal<Partial<Event> | null>(null);
  eventError = signal<string | null>(null);

  speciesOptions = [
    { label: 'Perro', value: 'dog' },
    { label: 'Gato', value: 'cat' }
  ];

  genderOptions = [
    { label: 'Macho', value: 'male' },
    { label: 'Hembra', value: 'female' }
  ];

  sizeOptions = [
    { label: 'Pequeño', value: 'small' },
    { label: 'Mediano', value: 'medium' },
    { label: 'Grande', value: 'large' }
  ];

  constructor() {
    this.breadcrumbService.setBreadcrumbs([
      { label: 'Inicio', routerLink: '/' },
      { label: 'Panel de administración', routerLink: '/admin' }
    ]);

    this.loadAll();
  }

  loadAll() {
    this.animalService.getAnimals().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(v => this.animals.set(v));
    this.eventService.getEvents().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(v => this.events.set(v));
    this.appointmentService.getAppointments().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(v => this.appointments.set(v));
    this.adoptionService.getRequests()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(v => this.adoptionRequests.set(v));
  }

  speciesLabel(species: string): string {
    return species === 'dog' ? 'Perro' : 'Gato';
  }

  genderLabel(gender: string): string {
    return gender === 'male' ? 'Macho' : 'Hembra';
  }

  sizeLabel(size: string): string {
    const sizes: Record<string, string> = {
      small: 'Pequeño',
      medium: 'Mediano',
      large: 'Grande'
    };
    return sizes[size] ?? size;
  }

  // Animal Methods
  openNewAnimal() {
    this.editingAnimal.set({
      name: '', species: 'dog', gender: 'male', size: 'medium', birthDate: '', sociability: 3, description: '', imageUrl: ''
    });
    this.animalDialog.set(true);
  }

  editAnimal(animal: Animal) {
    this.editingAnimal.set({ ...animal });
    this.animalDialog.set(true);
  }

  saveAnimal() {
    const animal = this.editingAnimal();
    if (animal) {
      if (animal.id) {
        this.animalService.updateAnimal(animal.id, animal).subscribe(() => {
          this.loadAll();
          this.animalDialog.set(false);
          this.editingAnimal.set(null);
          this.showAnimalToast(true);
        });
      } else {
        this.animalService.addAnimal(animal as Omit<Animal, 'id' | 'createdAt'>).subscribe(() => {
          this.loadAll();
          this.animalDialog.set(false);
          this.editingAnimal.set(null);
          this.showAnimalToast(false);
        });
      }
    }
  }

  deleteAnimal(id: number) {
    if (confirm('¿Estás seguro de que quieres eliminar este animal?')) {
      this.animalService.deleteAnimal(id).subscribe(() => {
        this.loadAll();
        this.messageService.add({
          severity: 'success',
          summary: 'Animal eliminado',
          detail: 'El animal ha sido eliminado correctamente.'
        });
      });
    }
  }

  // Event Methods
  openNewEvent() {
    this.editingEvent.set({
      title: '', date: new Date().toISOString().split('T')[0], location: '', description: '', imageUrl: ''
    });
    this.eventDialog.set(true);
  }

  editEvent(event: Event) {
    this.editingEvent.set({
      ...event,
      date: event.date ? event.date.toString().split('T')[0].split(' ')[0] : ''
    });
    this.eventDialog.set(true);
  }

  saveEvent() {
    const event = this.editingEvent();
    if (event) {
      this.eventError.set(null);
      const request = event.id
        ? this.eventService.updateEvent(event.id, event)
        : this.eventService.createEvent(event as Omit<Event, 'id' | 'createdAt' | 'updatedAt'>);

      request.subscribe({
        next: () => {
          this.loadAll();
          this.eventDialog.set(false);
          this.editingEvent.set(null);
          this.showEventToast(!!event.id);
        },
        error: (err) => {
          if (err.status === 422 && err.error?.errors?.title) {
            this.eventError.set(err.error.errors.title[0]);
          }
        }
      });
    }
  }

  deleteEvent(id: number) {
    if (confirm('¿Estás seguro de que quieres eliminar este evento?')) {
      this.eventService.deleteEvent(id).subscribe(() => {
        this.loadAll();
        this.messageService.add({
          severity: 'success',
          summary: 'Evento eliminado',
          detail: 'El evento ha sido eliminado correctamente.'
        });
      });
    }
  }

  // Appointment Methods
  appointmentStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      pending: 'Pendiente',
      confirmed: 'Confirmada',
      cancelled: 'Cancelada'
    };
    return labels[status] ?? status;
  }

  updateAppointmentStatus(id: number, status: 'confirmed' | 'cancelled' | 'pending') {
    this.appointmentService.updateAppointmentStatus(id, status).subscribe(() => this.loadAll());
  }

  getSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast' {
    switch (status) {
      case 'confirmed': return 'success';
      case 'cancelled': return 'danger';
      case 'pending': return 'warn';
      default: return 'secondary';
    }
  }

  // Adoption Request Methods
  adoptionStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      pending: 'Pendiente',
      confirmed: 'Confirmada',
      rejected: 'Rechazada'
    };
    return labels[status] ?? status;
  }
  updateAdoptionStatus(id: number, status: 'approved' | 'rejected' | 'pending') {
    this.adoptionService.updateStatus(id, status).subscribe(() => this.loadAll());
  }

  getAdoptionSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast' {
    switch (status) {
      case 'approved': return 'success';
      case 'rejected': return 'danger';
      case 'pending': return 'warn';
      default: return 'secondary';
    }
  }

  private showAnimalToast(isEdit: boolean) {
    this.messageService.add({
      severity: 'success',
      summary: isEdit ? 'Animal actualizado' : 'Animal creado',
      detail: isEdit ? 'El animal se ha actualizado correctamente.' : 'El animal se ha creado correctamente.'
    });
  }

  private showEventToast(isEdit: boolean) {
    this.messageService.add({
      severity: 'success',
      summary: isEdit ? 'Evento actualizado' : 'Evento creado',
      detail: isEdit ? 'El evento se ha actualizado correctamente.' : 'El evento se ha creado correctamente.'
    });
  }
}

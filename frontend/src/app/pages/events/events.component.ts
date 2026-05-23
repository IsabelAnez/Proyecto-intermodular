import { Component, ChangeDetectionStrategy, inject, signal, DestroyRef } from '@angular/core';
import { EventService } from '../../services/event.service';
import { AuthService } from '../../services/auth.service';
import { Event } from '../../models/event.model';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { BreadcrumbService } from '../../services/breadcrumb.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-events',
  imports: [Button, Dialog, InputText, Textarea, FormsModule, DatePipe],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class EventsComponent {
  private eventService = inject(EventService);
  public authService = inject(AuthService);
  private breadcrumbService = inject(BreadcrumbService);
  private destroyRef = inject(DestroyRef);

  events = signal<Event[]>([]);

  eventDialog = signal(false);
  editingEvent = signal<Partial<Event> | null>(null);
  eventError = signal<string | null>(null);

  constructor() {
    this.breadcrumbService.setBreadcrumbs([
      { label: 'Inicio', routerLink: '/' },
      { label: 'Eventos', routerLink: '/events' }
    ]);

    this.loadEvents();
  }

  loadEvents() {
    this.eventService.getEvents().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(events => {
      this.events.set(events);
    });
  }

  openNewEvent() {
    this.editingEvent.set({
      title: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      location: '',
      imageUrl: ''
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

  deleteEvent(id: number) {
    if (confirm('¿Estás seguro de que quieres eliminar este evento?')) {
      this.eventService.deleteEvent(id).subscribe(() => {
        this.loadEvents();
      });
    }
  }

  saveEvent() {
    const event = this.editingEvent();
    if (event) {
      this.eventError.set(null);
      const request = event.id
        ? this.eventService.updateEvent(event.id, event)
        : this.eventService.createEvent(event as Omit<Event, 'id'>);

      request.subscribe({
        next: () => {
          this.loadEvents();
          this.eventDialog.set(false);
          this.editingEvent.set(null);
        },
        error: (err) => {
          if (err.status === 422 && err.error?.errors?.title) {
            this.eventError.set(err.error.errors.title[0]);
          }
        }
      });
    }
  }
}

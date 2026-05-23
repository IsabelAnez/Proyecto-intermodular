import { Component, ChangeDetectionStrategy, inject, signal, effect, input, DestroyRef, computed } from '@angular/core';
import { AnimalService } from '../../services/animal.service';
import { AppointmentService } from '../../services/appointment.service';
import { AuthService } from '../../services/auth.service';
import { Animal } from '../../models/animal.model';
import { FormBuilder, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { Select } from 'primeng/select';
import { Dialog } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { BreadcrumbService } from '../../services/breadcrumb.service';
import { Router } from '@angular/router';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { differenceInMonths } from 'date-fns';


@Component({
  selector: 'app-animal-detail',
  imports: [ReactiveFormsModule, FormsModule, Button, DatePicker, Select, Dialog, InputText, Textarea],
  templateUrl: './animal-detail.component.html',
  styleUrls: ['./animal-detail.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'flex-1 flex flex-col'
  }
})
export default class AnimalDetailComponent {
  private animalService = inject(AnimalService);
  private appointmentService = inject(AppointmentService);
  public authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  public router = inject(Router);
  private breadcrumbService = inject(BreadcrumbService);
  private destroyRef = inject(DestroyRef);

  id = input<string>('');
  animal = signal<Animal | null>(null);

  appointmentModalVisible = signal(false);
  editModalVisible = signal(false);
  editingAnimal = signal<Partial<Animal> | null>(null);

  timeSlots = [
    { label: '10:00', value: '10:00' },
    { label: '11:00', value: '11:00' },
    { label: '12:00', value: '12:00' },
    { label: '16:00', value: '16:00' },
    { label: '17:00', value: '17:00' },
    { label: '18:00', value: '18:00' }
  ];

  bookedSlots = signal<string[]>([]);
  availableTimeSlots = computed(() => {
    const booked = this.bookedSlots();
    return this.timeSlots.map(slot => ({
      ...slot,
      disabled: booked.includes(slot.value)
    }));
  });

  speciesOptions = [
    { label: 'Dog', value: 'dog' },
    { label: 'Cat', value: 'cat' }
  ];

  sizeOptions = [
    { label: 'Small', value: 'small' },
    { label: 'Medium', value: 'medium' },
    { label: 'Large', value: 'large' }
  ];

  appointmentForm = this.fb.group({
    name: [{ value: '', disabled: true }, Validators.required],
    email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.maxLength(20)]],
    date: [null as Date | null, Validators.required],
    time: [null as string | null, Validators.required],
    message: ['']
  });

  minDate = new Date();

  constructor() {
    effect(() => {
      const currentAnimal = this.animal();
      if (currentAnimal) {
        this.breadcrumbService.setBreadcrumbs([
          { label: 'Inicio', routerLink: '/' },
          { label: 'Nuestros Animales', routerLink: '/animals' },
          { label: currentAnimal.name, routerLink: '/animals/' + currentAnimal.id }
        ]);
      } else {
        this.breadcrumbService.setBreadcrumbs([
          { label: 'Inicio', routerLink: '/' },
          { label: 'Nuestros Animales', routerLink: '/animals' }
        ]);
      }
    });

    effect(() => {
      const currentId = this.id();
      if (currentId) {
        this.animalService.getAnimalById(currentId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(found => {
          this.animal.set(found);
        });
      }
    });

    this.appointmentForm.get('date')?.valueChanges.pipe(takeUntilDestroyed()).subscribe(date => {
      const currentAnimal = this.animal();
      if (date && currentAnimal) {
        const dateStr = date.toISOString().split('T')[0];
        this.appointmentService.getBookedSlots(currentAnimal.id, dateStr).subscribe(booked => {
          this.bookedSlots.set(booked);
        });
      } else {
        this.bookedSlots.set([]);
      }
    });
  }
  sociabilityLabel(score: number): string {
    if (score <= 1) return 'Tímido';
    if (score === 2) return 'Reservado';
    if (score === 3) return 'Amigable';
    if (score === 4) return 'Social';
    return 'Muy sociable';
  }

  genderIcon(gender: string | undefined): string {
    return gender === 'female' ? 'pi pi-venus' : 'pi pi-mars';
  }

  speciesIcon(species: string | undefined): string {
    return species === 'dog' ? 'fa-solid fa-dog' : 'fa-solid fa-cat';
  }

  speciesLabel(species: string | undefined): string {
    return species === 'dog' ? 'Perro' : 'Gato';
  }

  genderLabel(gender: string | undefined): string {
    return gender === 'male' ? 'Macho' : 'Hembra';
  }

  ageLabel(birthDate: string | undefined): string {
    if (!birthDate) return '';
    const months = differenceInMonths(new Date(), new Date(birthDate));
    if (months < 12) return `${months} meses`;
    const years = Math.floor(months / 12);
    const remaining = months % 12;
    if (remaining === 0) return `${years} año${years > 1 ? 's' : ''}`;
    return `${years} año${years > 1 ? 's' : ''} y ${remaining} mes${remaining > 1 ? 'es' : ''}`;
  }

  sizeLabel(size: string | undefined): string {
    const sizes: Record<string, string> = {
      small: 'Pequeño',
      medium: 'Mediano',
      large: 'Grande'
    };
    return size ? (sizes[size] ?? size) : '';
  }

  handleMeetClick() {
    if (this.authService.role() === 'guest') {
      this.router.navigate(['/login'], { queryParams: { returnUrl: '/animals/' + this.id() } });
    } else {
      const user = this.authService.currentUser();
      if (user) {
        this.appointmentForm.patchValue({
          name: user.name,
          email: user.email,
          phone: user.phone || ''
        });
      }
      this.appointmentModalVisible.set(true);
    }
  }

  handleAdoptClick() {
    if (this.authService.role() === 'guest') {
      this.router.navigate(['/login'], { queryParams: { returnUrl: '/animals/' + this.id() } });
    } else {
      this.router.navigate(['/adoption'], { queryParams: { animalId: this.id() } });
    }
  }

  submitAppointment() {
    if (this.appointmentForm.invalid) return;
    const currentAnimal = this.animal();
    if (!currentAnimal) return;

    const raw = this.appointmentForm.getRawValue();
    this.appointmentService.requestAppointment({
      animalId: currentAnimal.id,
      applicantName: raw.name!,
      email: raw.email!,
      phone: raw.phone!,
      date: raw.date!.toISOString().split('T')[0],
      time: raw.time!
    }).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Solicitud de cita enviada',
          detail: `Nos vemos el ${this.appointmentForm.value.date?.toLocaleDateString()} a las ${this.appointmentForm.value.time}.`
        });
        this.appointmentModalVisible.set(false);
        this.appointmentForm.reset();
      },
      error: (err) => {
        if (err.status === 422 && err.error?.errors?.time) {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.errors.time[0] });
        }
      }
    });
  }

  openEditModal() {
    const current = this.animal();
    if (current) {
      this.editingAnimal.set({ ...current });
      this.editModalVisible.set(true);
    }
  }

  saveEdit() {
    const data = this.editingAnimal();
    if (data && data.id) {
      this.animalService.updateAnimal(data.id, data).subscribe(updated => {
        this.animal.set(updated);
        this.editModalVisible.set(false);
        this.messageService.add({ severity: 'success', summary: 'Animal actualizado', detail: 'Animal actualizado correctamente.' });
      });
    }
  }

  deleteAnimal() {
    const currentAnimal = this.animal();
    if (currentAnimal && confirm(`¿Seguro que quieres eliminar a ${currentAnimal.name}?`)) {
      this.animalService.deleteAnimal(currentAnimal.id).subscribe(() => {
        this.messageService.add({ severity: 'success', summary: 'Animal eliminado', detail: `${currentAnimal.name} ha sido eliminado.` });
        setTimeout(() => this.router.navigate(['/animals']), 1000);
      });
    }
  }
}

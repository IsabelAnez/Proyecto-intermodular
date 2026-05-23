import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AnimalService } from '../../services/animal.service';
import { AuthService } from '../../services/auth.service';
import { Router, ActivatedRoute } from '@angular/router';
import { BreadcrumbService } from '../../services/breadcrumb.service';
import { Button } from 'primeng/button';
import { Select } from 'primeng/select';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { MessageService } from 'primeng/api';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Animal } from '../../models/animal.model';
import { AdoptionService } from '../../services/adoption.service';

@Component({
  selector: 'app-adoption-form',
  imports: [ReactiveFormsModule, Button, Select, InputText, Textarea],
  templateUrl: './adoption-form.component.html',
  styleUrls: ['./adoption-form.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class AdoptionFormComponent {
  private fb = inject(FormBuilder);
  private animalService = inject(AnimalService);
  private adoptionService = inject(AdoptionService);
  public authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private breadcrumbService = inject(BreadcrumbService);
  private messageService = inject(MessageService);

  animals = signal<Animal[]>([]);
  currentStep = signal(1);

  animalOptions = signal<{ label: string, value: number }[]>([]);
  isAnimalFixed = signal(false);

  adoptionForm = this.fb.group({
    animalId: [null as number | null, Validators.required],
    fullName: [{ value: '', disabled: true }, Validators.required],
    email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
    phone: [{ value: '', disabled: true }, Validators.required],
    propertyType: ['', Validators.required],
    gardenAccess: [null as boolean | null, Validators.required],
    otherPets: [null as boolean | null, Validators.required],
    householdMembers: ['', [Validators.required, Validators.maxLength(500)]],
    additionalInfo: ['']
  });

  propertyOptions = [
    { label: 'Piso', value: 'apartment' },
    { label: 'Casa', value: 'house' },
    { label: 'Chalet / Zona rural', value: 'farm' }
  ];

  yesNoOptions = [
    { label: 'Sí', value: true },
    { label: 'No', value: false }
  ];

  constructor() {
    this.breadcrumbService.setBreadcrumbs([
      { label: 'Inicio', routerLink: '/' },
      { label: 'Adoptar', routerLink: '/adoption' }
    ]);

    this.animalService.getAnimals().pipe(takeUntilDestroyed()).subscribe(animals => {
      this.animals.set(animals);
      const opts = animals.map(a => ({ label: a.name + ' (' + a.species + ')', value: a.id }));
      this.animalOptions.set(opts);
    });

    const animalId = this.route.snapshot.queryParamMap.get('animalId');
    if (animalId) {
      this.adoptionForm.patchValue({ animalId: Number(animalId) });
      this.adoptionForm.get('animalId')?.disable();
      this.isAnimalFixed.set(true);
    }

    const user = this.authService.currentUser();
    if (user) {
      this.adoptionForm.patchValue({
        fullName: user.name,
        email: user.email,
        phone: user.phone || ''
      });
    }
  }

  nextStep() {
    if (this.currentStep() === 1) {
      const controls = ['animalId', 'fullName', 'email', 'phone'];
      const step1Valid = controls.every(key => {
        const ctrl = this.adoptionForm.get(key);
        return ctrl && (ctrl.valid || ctrl.disabled);
      });
      if (!step1Valid) {
        this.adoptionForm.markAllAsTouched();
        return;
      }
    }
    if (this.currentStep() === 2) {
      const controls = ['propertyType', 'gardenAccess', 'otherPets', 'householdMembers'];
      const step2Valid = controls.every(key => {
        const ctrl = this.adoptionForm.get(key);
        return ctrl && (ctrl.valid || ctrl.disabled);
      });
      if (!step2Valid) {
        this.adoptionForm.markAllAsTouched();
        return;
      }
    }
    this.currentStep.update(v => v + 1);
  }

  prevStep() {
    this.currentStep.update(v => v - 1);
  }

  get reviewData() {
    return this.adoptionForm.getRawValue();
  }

  submitApplication() {
    if (this.adoptionForm.invalid) return;

    const val = this.adoptionForm.getRawValue();

    this.adoptionService.submitRequest({
      animalId: val.animalId!,
      fullName: val.fullName!,
      email: val.email!,
      phone: val.phone!,
      propertyType: val.propertyType as any,
      gardenAccess: !!val.gardenAccess,
      otherPets: !!val.otherPets,
      householdMembers: val.householdMembers!,
      additionalInfo: val.additionalInfo
    }).subscribe(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Solicitud Recibida',
        detail: 'Gracias! Nuestro equipo de adopciones revisará tu solicitud y se pondrá en contacto contigo pronto.'
      });

      setTimeout(() => {
        this.router.navigate(['/animals']);
      }, 2000);
    });
  }
}

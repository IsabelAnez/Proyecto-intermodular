import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { BreadcrumbService } from '../../services/breadcrumb.service';
import { Accordion, AccordionPanel, AccordionHeader, AccordionContent } from 'primeng/accordion';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { Checkbox } from 'primeng/checkbox';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { VolunteerApplicationService } from '../../services/volunteer-application.service';

/** Rejects an empty array — Validators.required does not work for array-typed controls. */
function nonEmptyArray(control: AbstractControl): ValidationErrors | null {
  return Array.isArray(control.value) && control.value.length > 0
    ? null
    : { required: true };
}

@Component({
  selector: 'app-volunteer',
  imports: [ReactiveFormsModule, Accordion, AccordionPanel, AccordionHeader, AccordionContent, Button, InputText, Textarea, Checkbox, Select],
  templateUrl: './volunteer.component.html',
  styleUrls: ['./volunteer.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class VolunteerComponent {
  private breadcrumbService = inject(BreadcrumbService);
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private volunteerService = inject(VolunteerApplicationService);

  roles = [
    {
      title: 'Paseador de perros',
      description: 'Ayuda a los perros del refugio a obtener el ejercicio y la socialización que necesitan. Requiere completar una orientación de 2 horas y comprometerse a al menos 2 horas por semana.',
      icon: 'pi-compass'
    },
    {
      title: 'Cuidadores de gatos',
      description: 'Brinda afecto y tiempo de juego muy necesarios a nuestros felinos residentes. Esto los ayuda a mantenerse socializados y aumenta sus posibilidades de adopción.',
      icon: 'pi-heart'
    },
    {
      title: 'Organizadores de eventos',
      description: 'Ayuda con campañas de adopción, eventos de recaudación de fondos y alcance comunitario. Una gran opción si necesitas un horario flexible.',
      icon: 'pi-calendar'
    }
  ];

  availabilityOptions = [
    { label: 'Lunes a Viernes (Mañana)', value: 'weekdays-am' },
    { label: 'Lunes a Viernes (Tarde)', value: 'weekdays-pm' },
    { label: 'Fines de semana', value: 'weekends' },
    { label: 'Flexible', value: 'flexible' }
  ];

  volunteerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    interests: [[] as string[], nonEmptyArray],
    availability: [null as any, Validators.required],
    motivation: ['', Validators.required]
  });

  constructor() {
    this.breadcrumbService.setBreadcrumbs([
      { label: 'Inicio', routerLink: '/' },
      { label: 'Voluntariado', routerLink: '/volunteer' }
    ]);
  }

  submitApplication() {
    if (this.volunteerForm.invalid) {
      this.volunteerForm.markAllAsTouched();
      return;
    }

    const val = this.volunteerForm.value;
    this.volunteerService.submit({
      name: val.name!,
      email: val.email!,
      phone: val.phone!,
      interests: val.interests || [],
      availability: val.availability as any,
      motivation: val.motivation!
    }).subscribe(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Solicitud de voluntariado enviada',
        detail: 'Gracias por tu interés. Nuestro coordinador de voluntariado se pondrá en contacto contigo pronto.'
      });

      this.volunteerForm.reset();
    });
  }
}

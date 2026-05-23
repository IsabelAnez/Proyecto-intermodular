import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { BreadcrumbService } from '../../services/breadcrumb.service';
import { inject } from '@angular/core';
import { Accordion, AccordionPanel, AccordionHeader, AccordionContent } from 'primeng/accordion';
import { Button } from 'primeng/button';

@Component({
  selector: 'app-collaborate',
  imports: [Accordion, AccordionPanel, AccordionHeader, AccordionContent, Button],
  templateUrl: './collaborate.component.html',
  styleUrls: ['./collaborate.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class CollaborateComponent {
  private breadcrumbService = inject(BreadcrumbService);

  donationTypeOptions = [
    { label: 'One-time', value: 'one-time' },
    { label: 'Monthly', value: 'monthly' }
  ];

  donationType = signal('one-time');
  selectedAmount = signal<number | null>(10);
  customAmount = signal<number | null>(null);

  faqs = [
    {
      question: '¿Adónde va mi dinero?',
      answer: 'El 100% de tu donación se destina directamente al cuidado de los animales: gastos veterinarios, comida, mantenimiento del refugio y artículos de enriquecimiento.'
    },
    {
      question: '¿Son deducibles de impuestos mis donaciones?',
      answer: '¡Sí! Puente Animal es una organización sin fines de lucro registrada. Recibirás un recibo de impuestos al final del año por tus contribuciones.'
    },
    {
      question: '¿Puedo apadrinar un animal específico?',
      answer: '¡Claro que sí! Por favor, incluye el nombre del animal en las notas de la donación, y nos aseguraremos de que los fondos se destinen a sus necesidades específicas.'
    }
  ];

  constructor() {
    this.breadcrumbService.setBreadcrumbs([
      { label: 'Inicio', routerLink: '/' },
      { label: 'Colaborar', routerLink: '/collaborate' }
    ]);
  }

  selectAmount(amount: number) {
    this.selectedAmount.set(amount);
    this.customAmount.set(null);
  }

  onCustomAmountChange(val: number) {
    this.customAmount.set(val);
    if (val) {
      this.selectedAmount.set(null);
    }
  }

  processDonation() {
    const amount = this.selectedAmount() || this.customAmount();
    if (!amount) return;
    alert(`Processing ${this.donationType()} donation of €${amount}. Thank you!`);
  }
}

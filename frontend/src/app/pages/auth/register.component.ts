import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { AuthService } from '../../services/auth.service';
import { BreadcrumbService } from '../../services/breadcrumb.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, Button, InputText, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'flex-1 flex flex-col'
  }
})
export default class RegisterComponent {
  registerErrors = signal<string[]>([]);
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private breadcrumbService = inject(BreadcrumbService);

  registerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  constructor() {
    this.breadcrumbService.setBreadcrumbs([
      { label: 'Inicio', routerLink: '/' },
      { label: 'Registrarse', routerLink: '/register' }
    ]);
  }

  register() {
    if (this.registerForm.invalid) return;
    const { name, email, phone, password } = this.registerForm.value;
    this.authService.register({ name: name!, email: email!, phone: phone!, password: password! }).subscribe({
      next: () => {
        this.router.navigate(['/animals']);
      },
      error: (err) => {
        const errors = err.error?.errors;
        if (errors) {
          const allErrors = Object.values(errors).flat() as string[];
          this.registerErrors.set(allErrors);
        } else {
          this.registerErrors.set([err.error?.message ?? 'Ha ocurrido un error. Inténtalo de nuevo.']);
        }
      }
    });
  }
}

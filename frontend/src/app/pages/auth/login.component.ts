import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { AuthService } from '../../services/auth.service';
import { BreadcrumbService } from '../../services/breadcrumb.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, Button, InputText, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'flex-1 flex flex-col'
  }
})
export default class LoginComponent {
  loginErrors = signal<string[]>([]);
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private breadcrumbService = inject(BreadcrumbService);

  private returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/';

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  constructor() {
    this.breadcrumbService.setBreadcrumbs([
      { label: 'Inicio', routerLink: '/' },
      { label: 'Iniciar sesión', routerLink: '/login' }
    ]);
  }

  login() {
    if (this.loginForm.invalid) return;
    const { email, password } = this.loginForm.value;
    this.authService.login(email!, password!).subscribe({
      next: () => {
        const target = this.authService.isAdmin() ? '/admin' : this.returnUrl;
        this.router.navigateByUrl(target);
      },
      error: (err) => {
        const errors = err.error?.errors;
        if (errors) {
          const allErrors = Object.values(errors).flat() as string[];
          this.loginErrors.set(allErrors);
        } else {
          this.loginErrors.set([err.error?.message ?? 'Ha ocurrido un error. Inténtalo de nuevo.']);
        }
      }
    });
  }
}

import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, finalize } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';

export type UserRole = 'guest' | 'client' | 'admin';

export interface CurrentUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'pa_token';
  private readonly USER_KEY = 'pa_user';

  readonly currentUser = signal<CurrentUser | null>(this._loadUser());
  readonly role = computed<UserRole>(() => this.currentUser()?.role ?? 'guest');
  readonly isAuthenticated = computed(() => this.role() !== 'guest');
  readonly isClient = computed(() => this.role() === 'client');
  readonly isAdmin = computed(() => this.role() === 'admin');

  constructor(private http: HttpClient) { }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  register(data: { name: string; email: string; password: string; phone?: string }): Observable<any> {
    return this.http.post<{ user: CurrentUser; token: string }>(`${API_BASE_URL}/auth/register`, data).pipe(
      tap(res => this._persistSession(res.user, res.token))
    );
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post<{ user: CurrentUser; token: string }>(`${API_BASE_URL}/auth/login`, { email, password }).pipe(
      tap(res => this._persistSession(res.user, res.token))
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${API_BASE_URL}/auth/logout`, {}).pipe(
      finalize(() => this._clearSession())
    );
  }

  private _persistSession(user: CurrentUser, token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    this.currentUser.set(user);
  }

  private _clearSession(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUser.set(null);
  }

  private _loadUser(): CurrentUser | null {
    try {
      const raw = localStorage.getItem(this.USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
}

import { Component, inject, signal, HostListener } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [Button, RouterLink, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  public router = inject(Router);
  public authService = inject(AuthService);

  scrolled = signal(false);
  mobileOpen = signal(false);
  helpDropdownOpen = signal(false);
  desktopHelpDropdownOpen = signal(false);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.scrolled.set(window.scrollY > 10);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.help-dropdown-container')) {
      this.desktopHelpDropdownOpen.set(false);
    }
  }

  @HostListener('window:keydown.escape')
  onEscape() {
    this.desktopHelpDropdownOpen.set(false);
    this.mobileOpen.set(false);
  }

  toggleMobileMenu() {
    this.mobileOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.mobileOpen.set(false);
    this.helpDropdownOpen.set(false);
  }

  toggleHelpDropdown() {
    this.helpDropdownOpen.update(v => !v);
  }

  toggleDesktopHelpDropdown(event: Event) {
    event.stopPropagation();
    this.desktopHelpDropdownOpen.update(v => !v);
  }

  logout() {
    this.authService.logout().subscribe({
      next: () => this.afterLogout(),
      error: () => this.afterLogout()
    });
  }

  navClass(): string {
    return this.scrolled()
      ? 'bg-white/80 backdrop-blur-md shadow-sm'
      : 'bg-white';
  }

  mobileMenuIcon(): string {
    return this.mobileOpen() ? 'pi-times' : 'pi-bars';
  }

  helpChevronIcon(): string {
    return this.helpDropdownOpen() ? 'pi-chevron-up' : 'pi-chevron-down';
  }

  private afterLogout() {
    this.closeMobileMenu();
    this.router.navigate(['/']);
  }
}

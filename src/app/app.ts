import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { I18nService } from './i18n';
import { TranslatePipe } from './translate.pipe';

interface NavLink {
  label: 'nav.home' | 'nav.about' | 'nav.services' | 'nav.team' | 'nav.contact';
  path: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, TranslatePipe],
  templateUrl: './app.html',
})
export class App {
  protected readonly i18n = inject(I18nService);
  protected isMenuOpen = false;
  protected readonly routeAnimationClass = signal('');
  protected readonly year = new Date().getFullYear();
  protected readonly navLinks: NavLink[] = [
    { label: 'nav.home', path: '/home' },
    { label: 'nav.about', path: '/about' },
    { label: 'nav.services', path: '/services' },
    { label: 'nav.team', path: '/team' },
    { label: 'nav.contact', path: '/contact' },
  ];

  protected toggleMobileMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  protected closeMobileMenu(): void {
    this.isMenuOpen = false;
  }

  protected changeLanguage(event: Event): void {
    const select = event.target;
    if (select instanceof HTMLSelectElement) {
      this.i18n.setLanguage(select.value);
    }
  }

  protected onRouteActivate(): void {
    this.routeAnimationClass.set('');
    window.requestAnimationFrame(() => this.routeAnimationClass.set('route-slide-up'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

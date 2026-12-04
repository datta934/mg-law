import { provideRouter, Router } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render links for each page route', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.navbar-nav a').length).toBe(5);
    expect(compiled.querySelector('.navbar-nav')?.textContent).toContain('Home');
    expect(compiled.querySelector('.navbar-nav')?.textContent).toContain('Contact');
    expect(compiled.querySelector('.footer-directory')?.textContent).toContain('Publications');
    expect(compiled.querySelector('.footer-directory')?.textContent).toContain('Newsletter');
    expect(compiled.querySelector('footer p')?.textContent).toContain('Copyright');
  });

  it('should use the slide-up animation on every route', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    const waitForAnimationFrame = () =>
      new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));

    await router.navigateByUrl('/home');
    await waitForAnimationFrame();
    fixture.detectChanges();
    const routeStage = (fixture.nativeElement as HTMLElement).querySelector('main') as HTMLElement;
    expect(routeStage.querySelector('.parallax-content1 h2')).not.toBeNull();
    expect(routeStage.querySelector('.parallax-content1 h1')).toBeNull();
    expect(routeStage.classList.contains('route-slide-up')).toBe(true);

    for (const route of ['/about', '/services', '/team', '/contact']) {
      await router.navigateByUrl(route);
      fixture.detectChanges();
      await waitForAnimationFrame();
      fixture.detectChanges();
      expect(routeStage.classList.contains('route-slide-up')).toBe(true);
    }

    await router.navigateByUrl('/home');
    fixture.detectChanges();
    await waitForAnimationFrame();
    fixture.detectChanges();
    expect(routeStage.classList.contains('route-slide-up')).toBe(true);
  });

  it('should translate route content and navigation from the navbar selector', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const languageSelect = fixture.nativeElement.querySelector('select') as HTMLSelectElement;
    languageSelect.value = 'es';
    languageSelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    await TestBed.inject(Router).navigateByUrl('/about');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.navbar-nav')?.textContent).toContain('Nosotros');
    expect(compiled.querySelector('.about-item-title')?.textContent).toContain('Décadas de experiencia');
    expect(compiled.querySelectorAll('.about-item-copy').length).toBe(6);
    expect(compiled.querySelector('h1')?.textContent).toContain('Nosotros');
    expect(languageSelect.getAttribute('aria-label')).toBe('Idioma');
    expect(document.documentElement.lang).toBe('es');

    languageSelect.value = 'en';
    languageSelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  });

  it('should display seven lawyer profiles and the group photo', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/team');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.lawyer-card')).toHaveLength(7);
    expect(compiled.querySelector('.team-group img')?.getAttribute('src')).toBe('assets/images/team/8.webp');
    expect(compiled.querySelector('.lawyer-modal')?.getAttribute('aria-labelledby')).toBe('lawyer-dialog-title');
  });
});

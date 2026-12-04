import { Routes } from '@angular/router';
import { AboutPage, ContactPage, HomePage, ServicesPage, TeamPage } from './pages';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: HomePage, title: 'Home' },
  { path: 'about', component: AboutPage, title: 'About' },
  { path: 'services', component: ServicesPage, title: 'Services' },
  { path: 'team', component: TeamPage, title: 'Team' },
  { path: 'partners', pathMatch: 'full', redirectTo: 'team' },
  { path: 'contact', component: ContactPage, title: 'Contact' },
  { path: '**', redirectTo: 'home' },
];

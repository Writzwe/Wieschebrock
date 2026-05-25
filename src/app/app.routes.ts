import { Routes } from '@angular/router';
import { Home } from './components/sites/home/home';
import { Leistungen } from './components/sites/leistungen/leistungen/leistungen';
import { UeberUns } from './components/sites/ueber-uns/ueber-uns';
import { Kontakt } from './components/sites/kontakt/kontakt';
import { Impressum } from './components/sites/impressum/impressum';
import { Datenschutz } from './components/sites/datenschutz/datenschutz';
import { Cookies } from './components/sites/cookies/cookies';
import { Jobs } from './components/sites/jobs/jobs';



export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'leistungen',
    component: Leistungen,
  },
  {
    path: 'ueber-uns',
    component: UeberUns,
  },
  {
    path: 'kontakt',
    component: Kontakt,
  },
  {
    path: 'jobs',
    component: Jobs,
  },
  {
    path: 'impressum',
    component: Impressum,
  },
  {
    path: 'datenschutz',
    component: Datenschutz,
  },
  {
    path: 'cookies',
    component: Cookies,
  },
  {
    path: '**',
    redirectTo: '',
  },
];

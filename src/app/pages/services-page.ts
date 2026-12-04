import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../i18n';
import { TranslatePipe } from '../translate.pipe';
import { SERVICE_SECTIONS } from './page-data';
import { bindPageTitle } from './page-title';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  templateUrl: './services-page.html',
})
export class ServicesPage {
  protected readonly services = SERVICE_SECTIONS;

  constructor(i18n: I18nService) {
    bindPageTitle(i18n, 'page.services.title');
  }
}

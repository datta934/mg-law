import { Component } from '@angular/core';
import { I18nService } from '../i18n';
import { TranslatePipe } from '../translate.pipe';
import { ABOUT_ITEMS } from './page-data';
import { bindPageTitle } from './page-title';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './about-page.html',
})
export class AboutPage {
  protected readonly aboutItems = ABOUT_ITEMS;

  constructor(i18n: I18nService) {
    bindPageTitle(i18n, 'page.about.title');
  }
}

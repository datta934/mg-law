import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../i18n';
import { TranslatePipe } from '../translate.pipe';
import { bindPageTitle } from './page-title';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  templateUrl: './home-page.html',
})
export class HomePage {
  constructor(i18n: I18nService) {
    bindPageTitle(i18n, 'page.home.title');
  }
}

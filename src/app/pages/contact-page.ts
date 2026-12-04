import { Component } from '@angular/core';
import { I18nService } from '../i18n';
import { TranslatePipe } from '../translate.pipe';
import { bindPageTitle } from './page-title';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './contact-page.html',
})
export class ContactPage {
  constructor(private readonly i18n: I18nService) {
    bindPageTitle(i18n, 'page.contact.title');
  }

  protected onContactSubmit(event: Event): void {
    event.preventDefault();
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) {
      throw new Error('Contact form submission did not originate from a form.');
    }

    const data = new FormData(form);
    const fields = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      subject: String(data.get('subject') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };

    if (Object.values(fields).some((value) => !value)) {
      window.alert(this.i18n.translate('contact.validation'));
      return;
    }

    const recipients = 'bmukherjee@mukherjeegonzalez.com.mx,fgonzalez@mukherjeegonzalez.com.mx';
    const body = [
      `${this.i18n.translate('contact.name')}: ${fields.name}`,
      `${this.i18n.translate('contact.email')}: ${fields.email}`,
      `${this.i18n.translate('contact.phone')}: ${fields.phone}`,
      `${this.i18n.translate('contact.message')}: ${fields.message}`,
    ].join('\r\n');
    const subject = fields.subject || this.i18n.translate('contact.defaultSubject');
    window.location.href = `mailto:${recipients}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}

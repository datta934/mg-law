import { effect } from '@angular/core';
import { I18nService, TranslationKey } from '../i18n';

export function bindPageTitle(i18n: I18nService, key: TranslationKey): void {
  effect(() => {
    document.title = `${i18n.translate(key)} | Mukherjee González`;
  });
}

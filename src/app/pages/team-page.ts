import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { I18nService } from '../i18n';
import { TranslatePipe } from '../translate.pipe';
import { LAWYERS, Lawyer } from './page-data';
import { bindPageTitle } from './page-title';

@Component({
  selector: 'app-team-page',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './team-page.html',
})
export class TeamPage {
  protected readonly i18n = inject(I18nService);
  protected readonly lawyers = LAWYERS;
  protected readonly selectedLawyer = signal<Lawyer | null>(null);
  private readonly lawyerDialog = viewChild.required<ElementRef<HTMLDialogElement>>('lawyerDialog');
  private modalOpener: HTMLElement | null = null;

  constructor() {
    bindPageTitle(this.i18n, 'page.team.title');
  }

  protected openLawyerModal(lawyer: Lawyer, event: Event): void {
    const opener = event.currentTarget;
    this.modalOpener = opener instanceof HTMLElement ? opener : null;
    this.selectedLawyer.set(lawyer);
    const dialog = this.lawyerDialog().nativeElement;
    dialog.showModal();
    window.requestAnimationFrame(() => dialog.querySelector<HTMLButtonElement>('.lawyer-modal__close')?.focus());
  }

  protected closeLawyerModal(): void {
    this.lawyerDialog().nativeElement.close();
  }

  protected onLawyerDialogClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeLawyerModal();
    }
  }

  protected onLawyerDialogClose(): void {
    this.selectedLawyer.set(null);
    this.modalOpener?.focus();
    this.modalOpener = null;
  }
}

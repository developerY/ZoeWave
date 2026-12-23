import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ModalService } from '../../services/modal.service';
import { ContactApi } from '../../services/contact-api';
import { validateContactSubmission } from '../../data/zoewave-logic';

@Component({
  selector: 'app-contact-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './contact-modal.html'
})
export class ContactModal {
  modalService = inject(ModalService);
  private readonly contactApi = inject(ContactApi);

  isSubmitting = signal(false);
  isSubmitted = signal(false);
  errorMessage = signal<string | null>(null);
  deliveryMessageId = signal<string | null>(null);

  contactForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    organization: new FormControl('', { nonNullable: true }),
    topic: new FormControl('R&D Collaboration', { nonNullable: true }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(10)] }),
    website: new FormControl('', { nonNullable: true })
  });

  close(): void {
    this.errorMessage.set(null);
    this.modalService.closeContactModal();
  }

  async submit(): Promise<void> {
    if (this.isSubmitting()) {
      return;
    }

    this.errorMessage.set(null);
    const formVals = this.contactForm.getRawValue();
    const validation = validateContactSubmission(formVals.name, formVals.email, formVals.message);

    if (!validation.valid) {
      this.errorMessage.set(validation.error || 'Please check your inputs.');
      return;
    }

    this.isSubmitting.set(true);

    const result = await this.contactApi.sendInquiry({
      name: formVals.name.trim(),
      email: formVals.email.trim(),
      organization: formVals.organization.trim(),
      topic: formVals.topic,
      message: formVals.message.trim(),
      website: formVals.website
    });

    this.isSubmitting.set(false);

    if (!result.ok) {
      this.errorMessage.set(result.error || 'Unable to send your inquiry right now. Please try again.');
      return;
    }

    this.deliveryMessageId.set(result.messageId ?? null);
    this.isSubmitted.set(true);
  }

  resetForm(): void {
    this.contactForm.reset({
      name: '',
      email: '',
      organization: '',
      topic: 'R&D Collaboration',
      message: '',
      website: ''
    });
    this.isSubmitted.set(false);
    this.errorMessage.set(null);
    this.deliveryMessageId.set(null);
  }
}

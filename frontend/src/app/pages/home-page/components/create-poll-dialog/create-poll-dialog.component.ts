import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { PollsApiService } from '../../../../shared/services/api/polls-api.service';
import { CreatePollDto, Poll } from '../../../../shared/models/poll.interface';

@Component({
  selector: 'app-create-poll-dialog',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-poll-dialog.component.html',
  styleUrl: './create-poll-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreatePollDialogComponent {
  private fb = inject(FormBuilder);
  private pollsApiService = inject(PollsApiService);

  @Input() isOpen = false;
  @Output() closeDialog = new EventEmitter<void>();
  @Output() pollCreated = new EventEmitter<Poll>();

  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  pollForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(255)]],
    optionA: ['', [Validators.required, Validators.maxLength(255)]],
    optionB: ['', [Validators.required, Validators.maxLength(255)]],
  });

  onClose(): void {
    this.closeDialog.emit();
    this.resetForm();
  }

  onBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }

  onSubmit(): void {
    if (this.pollForm.valid) {
      this.loading.set(true);
      this.error.set(null);

      const pollData: CreatePollDto = this.pollForm.value;

      this.pollsApiService.createPoll(pollData).subscribe({
        next: (poll) => {
          this.loading.set(false);
          this.pollCreated.emit(poll);
          this.onClose();
        },
        error: (err) => {
          this.loading.set(false);
          this.error.set('Failed to create poll. Please try again.');
          console.error('Error creating poll:', err);
        },
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private resetForm(): void {
    this.pollForm.reset();
    this.error.set(null);
    this.loading.set(false);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.pollForm.controls).forEach((key) => {
      const control = this.pollForm.get(key);
      control?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string | null {
    const control = this.pollForm.get(fieldName);
    if (control?.touched && control?.errors) {
      if (control.errors['required']) {
        return `${
          fieldName.charAt(0).toUpperCase() + fieldName.slice(1)
        } is required`;
      }
      if (control.errors['maxlength']) {
        return `${
          fieldName.charAt(0).toUpperCase() + fieldName.slice(1)
        } must be less than 255 characters`;
      }
    }
    return null;
  }
}

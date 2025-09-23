import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CreatePollDialogComponent } from './create-poll-dialog.component';
import { PollsApiService } from '../../../../shared/services/api/polls-api.service';
import { of, throwError } from 'rxjs';

describe('CreatePollDialogComponent', () => {
  let component: CreatePollDialogComponent;
  let fixture: ComponentFixture<CreatePollDialogComponent>;
  let pollsApiService: jasmine.SpyObj<PollsApiService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('PollsApiService', ['createPoll']);

    await TestBed.configureTestingModule({
      imports: [
        CreatePollDialogComponent,
        ReactiveFormsModule,
        HttpClientTestingModule,
      ],
      providers: [{ provide: PollsApiService, useValue: spy }],
    }).compileComponents();

    fixture = TestBed.createComponent(CreatePollDialogComponent);
    component = fixture.componentInstance;
    pollsApiService = TestBed.inject(
      PollsApiService
    ) as jasmine.SpyObj<PollsApiService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values', () => {
    expect(component.pollForm.get('title')?.value).toBe('');
    expect(component.pollForm.get('optionA')?.value).toBe('');
    expect(component.pollForm.get('optionB')?.value).toBe('');
  });

  it('should emit closeDialog when onClose is called', () => {
    spyOn(component.closeDialog, 'emit');
    component.onClose();
    expect(component.closeDialog.emit).toHaveBeenCalled();
  });

  it('should create poll when form is valid', () => {
    const mockPoll = {
      id: 1,
      title: 'Test Poll',
      optionA: 'Option A',
      optionB: 'Option B',
      createdAt: '2023-01-01',
    };

    pollsApiService.createPoll.and.returnValue(of(mockPoll));
    spyOn(component.pollCreated, 'emit');
    spyOn(component.closeDialog, 'emit');

    component.pollForm.patchValue({
      title: 'Test Poll',
      optionA: 'Option A',
      optionB: 'Option B',
    });

    component.onSubmit();

    expect(pollsApiService.createPoll).toHaveBeenCalled();
    expect(component.pollCreated.emit).toHaveBeenCalledWith(mockPoll);
    expect(component.closeDialog.emit).toHaveBeenCalled();
  });

  it('should handle API error', () => {
    pollsApiService.createPoll.and.returnValue(
      throwError(() => new Error('API Error'))
    );

    component.pollForm.patchValue({
      title: 'Test Poll',
      optionA: 'Option A',
      optionB: 'Option B',
    });

    component.onSubmit();

    expect(component.error()).toBe('Failed to create poll. Please try again.');
  });

  it('should mark form as touched when submitting invalid form', () => {
    component.onSubmit();
    expect(component.pollForm.get('title')?.touched).toBe(true);
    expect(component.pollForm.get('optionA')?.touched).toBe(true);
    expect(component.pollForm.get('optionB')?.touched).toBe(true);
  });
});

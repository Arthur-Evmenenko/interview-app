import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { PollsComponent } from './polls.component';
import { PollsApiService } from '../../../../shared/services/api/polls-api.service';
import { of } from 'rxjs';

describe('PollsComponent', () => {
  let component: PollsComponent;
  let fixture: ComponentFixture<PollsComponent>;
  let pollsApiService: jasmine.SpyObj<PollsApiService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('PollsApiService', ['getPolls']);

    await TestBed.configureTestingModule({
      imports: [PollsComponent, HttpClientTestingModule],
      providers: [{ provide: PollsApiService, useValue: spy }],
    }).compileComponents();

    fixture = TestBed.createComponent(PollsComponent);
    component = fixture.componentInstance;
    pollsApiService = TestBed.inject(
      PollsApiService
    ) as jasmine.SpyObj<PollsApiService>;

    // Mock the API call
    pollsApiService.getPolls.and.returnValue(of([]));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open create dialog', () => {
    expect(component.showCreateDialog()).toBe(false);
    component.openCreateDialog();
    expect(component.showCreateDialog()).toBe(true);
  });

  it('should close create dialog', () => {
    component.showCreateDialog.set(true);
    component.closeCreateDialog();
    expect(component.showCreateDialog()).toBe(false);
  });

  it('should add new poll to list when poll is created', () => {
    const newPoll = {
      id: 1,
      title: 'Test Poll',
      optionA: 'Option A',
      optionB: 'Option B',
      createdAt: '2023-01-01',
    };

    component.polls.set([]);
    component.onPollCreated(newPoll);
    expect(component.polls()).toEqual([newPoll]);
  });

  it('should add new poll to beginning of existing polls', () => {
    const existingPoll = {
      id: 2,
      title: 'Existing Poll',
      optionA: 'Option A',
      optionB: 'Option B',
      createdAt: '2023-01-02',
    };

    const newPoll = {
      id: 1,
      title: 'New Poll',
      optionA: 'Option A',
      optionB: 'Option B',
      createdAt: '2023-01-01',
    };

    component.polls.set([existingPoll]);
    component.onPollCreated(newPoll);
    expect(component.polls()).toEqual([newPoll, existingPoll]);
  });
});

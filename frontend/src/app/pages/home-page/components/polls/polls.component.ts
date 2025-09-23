import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PollsApiService } from '../../../../shared/services/api/polls-api.service';
import { Poll } from '../../../../shared/models/poll.interface';
import { CreatePollDialogComponent } from '../create-poll-dialog/create-poll-dialog.component';
import { KeycloakService } from '../../../../shared/services/keycloak/keycloak.service';

@Component({
  selector: 'app-polls',
  imports: [CommonModule, CreatePollDialogComponent],
  templateUrl: './polls.component.html',
  styleUrl: './polls.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PollsComponent implements OnInit {
  private pollsApiService = inject(PollsApiService);
  private keycloakService = inject(KeycloakService);
  private router = inject(Router);

  polls = signal<Poll[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  showCreateDialog = signal<boolean>(false);

  ngOnInit(): void {
    this.loadPolls();
  }

  loadPolls(): void {
    this.loading.set(true);
    this.error.set(null);

    this.pollsApiService.getPolls().subscribe({
      next: (polls) => {
        this.polls.set(polls);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load polls');
        this.loading.set(false);
        console.error('Error loading polls:', err);
      },
    });
  }

  openCreateDialog(): void {
    this.showCreateDialog.set(true);
  }

  closeCreateDialog(): void {
    this.showCreateDialog.set(false);
  }

  onPollCreated(newPoll: Poll): void {
    // Add the new poll to the beginning of the list
    const currentPolls = this.polls();
    this.polls.set([newPoll, ...currentPolls]);
  }

  isAdmin(): boolean {
    return this.keycloakService.isAdmin();
  }

  viewPollDetails(pollId: number): void {
    this.router.navigate(['/poll', pollId]);
  }

  getTotalVotes(poll: Poll): number {
    return poll.votesA + poll.votesB;
  }
}

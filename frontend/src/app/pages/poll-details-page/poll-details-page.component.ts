import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PollsApiService } from '../../shared/services/api/polls-api.service';
import {
  Poll,
  VoteOption,
  VotePollDto,
} from '../../shared/models/poll.interface';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
  selector: 'app-poll-details-page',
  imports: [CommonModule, HeaderComponent],
  templateUrl: './poll-details-page.component.html',
  styleUrl: './poll-details-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PollDetailsPageComponent implements OnInit {
  private pollsApiService = inject(PollsApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  poll = signal<Poll | null>(null);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  voting = signal<boolean>(false);
  voted = signal<boolean>(false);

  ngOnInit(): void {
    const pollId = this.route.snapshot.paramMap.get('id');
    if (pollId) {
      this.loadPoll(+pollId);
    }
  }

  loadPoll(id: number): void {
    this.loading.set(true);
    this.error.set(null);

    this.pollsApiService.getPoll(id).subscribe({
      next: (poll) => {
        this.poll.set(poll);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load poll');
        this.loading.set(false);
        console.error('Error loading poll:', err);
      },
    });
  }

  vote(option: VoteOption): void {
    const poll = this.poll();
    if (!poll || this.voting() || this.voted()) {
      return;
    }

    this.voting.set(true);

    const voteData: VotePollDto = { option };

    this.pollsApiService.votePoll(poll.id, voteData).subscribe({
      next: (updatedPoll) => {
        this.poll.set(updatedPoll);
        this.voted.set(true);
        this.voting.set(false);
      },
      error: (err) => {
        console.error('Error voting on poll:', err);
        this.voting.set(false);
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }

  getTotalVotes(poll: Poll): number {
    return poll.votesA + poll.votesB;
  }

  getVotePercentage(votes: number, total: number): number {
    return total > 0 ? Math.round((votes / total) * 100) : 0;
  }

  // Expose VoteOption enum to template
  readonly VoteOption = VoteOption;
}

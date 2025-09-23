import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Poll, CreatePollDto, VotePollDto } from '../../models/poll.interface';

@Injectable({
  providedIn: 'root',
})
export class PollsApiService {
  private readonly baseUrl = 'http://localhost:3000/api/polls';

  constructor(private http: HttpClient) {}

  /**
   * Get all polls
   */
  getPolls(): Observable<Poll[]> {
    return this.http.get<Poll[]>(this.baseUrl);
  }

  /**
   * Get a single poll by ID
   */
  getPoll(id: number): Observable<Poll> {
    return this.http.get<Poll>(`${this.baseUrl}/${id}`);
  }

  /**
   * Create a new poll
   */
  createPoll(pollData: CreatePollDto): Observable<Poll> {
    return this.http.post<Poll>(this.baseUrl, pollData);
  }

  /**
   * Vote on a poll
   */
  votePoll(pollId: number, voteData: VotePollDto): Observable<Poll> {
    return this.http.patch<Poll>(`${this.baseUrl}/${pollId}/vote`, voteData);
  }
}

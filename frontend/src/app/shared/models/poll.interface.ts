export interface Poll {
  id: number;
  title: string;
  optionA: string;
  optionB: string;
  votesA: number;
  votesB: number;
  createdAt: string;
}

export interface CreatePollDto {
  title: string;
  optionA: string;
  optionB: string;
}

export enum VoteOption {
  A = 'A',
  B = 'B',
}

export interface VotePollDto {
  option: VoteOption;
}

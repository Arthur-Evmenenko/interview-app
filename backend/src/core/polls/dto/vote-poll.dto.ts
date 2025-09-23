import { IsEnum, IsNotEmpty } from 'class-validator';

export enum VoteOption {
  A = 'A',
  B = 'B',
}

export class VotePollDto {
  @IsNotEmpty()
  @IsEnum(VoteOption)
  option: VoteOption;
}

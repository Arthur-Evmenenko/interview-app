import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreatePollDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  title: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  optionA: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  optionB: string;
}

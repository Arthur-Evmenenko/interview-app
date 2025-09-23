import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Poll } from '../../entities/poll.entity';
import { CreatePollDto } from './dto/create-poll.dto';
import { VotePollDto, VoteOption } from './dto/vote-poll.dto';

@Injectable()
export class PollsService {
  constructor(
    @InjectRepository(Poll)
    private readonly pollRepository: Repository<Poll>,
  ) {}

  async findAll(): Promise<Poll[]> {
    return this.pollRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async create(createPollDto: CreatePollDto): Promise<Poll> {
    const poll = this.pollRepository.create(createPollDto);
    return this.pollRepository.save(poll);
  }

  async vote(id: number, votePollDto: VotePollDto): Promise<Poll> {
    const poll = await this.pollRepository.findOne({ where: { id } });

    if (!poll) {
      throw new NotFoundException(`Poll with ID ${id} not found`);
    }

    if (votePollDto.option === VoteOption.A) {
      poll.votesA += 1;
    } else if (votePollDto.option === VoteOption.B) {
      poll.votesB += 1;
    }

    return this.pollRepository.save(poll);
  }

  async findOne(id: number): Promise<Poll> {
    const poll = await this.pollRepository.findOne({ where: { id } });

    if (!poll) {
      throw new NotFoundException(`Poll with ID ${id} not found`);
    }

    return poll;
  }
}

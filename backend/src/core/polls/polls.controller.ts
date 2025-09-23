import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { PollsService } from './polls.service';
import { CreatePollDto } from './dto/create-poll.dto';
import { VotePollDto } from './dto/vote-poll.dto';
import { Poll } from '../../entities/poll.entity';
import { KeycloakGuard } from '../auth/keycloak.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('polls')
@UseGuards(KeycloakGuard)
export class PollsController {
  constructor(private readonly pollsService: PollsService) {}

  @Get()
  async findAll(): Promise<Poll[]> {
    return this.pollsService.findAll();
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles('admin')
  async create(@Body() createPollDto: CreatePollDto): Promise<Poll> {
    return this.pollsService.create(createPollDto);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Poll> {
    return await this.pollsService.findOne(id);
  }

  @Patch(':id/vote')
  async vote(
    @Param('id', ParseIntPipe) id: number,
    @Body() votePollDto: VotePollDto,
  ): Promise<Poll> {
    return await this.pollsService.vote(id, votePollDto);
  }
}

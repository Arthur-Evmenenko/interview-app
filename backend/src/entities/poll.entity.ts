import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({
  name: 'polls',
})
export class Poll {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'varchar',
    length: 255,
  })
  title: string;

  @Column({
    type: 'varchar',
    length: 255,
  })
  optionA: string;

  @Column({
    type: 'varchar',
    length: 255,
  })
  optionB: string;

  @Column({
    type: 'int',
    default: 0,
  })
  votesA: number;

  @Column({
    type: 'int',
    default: 0,
  })
  votesB: number;

  @CreateDateColumn()
  createdAt: Date;
}

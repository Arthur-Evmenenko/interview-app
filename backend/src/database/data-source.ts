import { Poll } from 'src/entities/poll.entity';
import { DataSource } from 'typeorm';

export const dataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'user',
  password: 'password',
  database: 'interview-app-db',
  entities: [Poll],
  migrations: [`${__dirname}/migrations/*.ts`],
});

import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPollsTable1758637220902 implements MigrationInterface {
    name = 'AddPollsTable1758637220902'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`polls\` (\`id\` int NOT NULL AUTO_INCREMENT, \`title\` varchar(255) NOT NULL, \`optionA\` varchar(255) NOT NULL, \`optionB\` varchar(255) NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE \`polls\``);
    }

}

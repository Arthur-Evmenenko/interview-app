import { MigrationInterface, QueryRunner } from "typeorm";

export class AddVoteFields1758641161837 implements MigrationInterface {
    name = 'AddVoteFields1758641161837'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`polls\` ADD \`votesA\` int NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE \`polls\` ADD \`votesB\` int NOT NULL DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`polls\` DROP COLUMN \`votesB\``);
        await queryRunner.query(`ALTER TABLE \`polls\` DROP COLUMN \`votesA\``);
    }

}

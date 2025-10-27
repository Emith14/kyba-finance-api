import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1761590499305 implements MigrationInterface {
    name = 'InitSchema1761590499305'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`usuarios\`
            ADD \`refreshToken\` varchar(255) NULL
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`usuarios\` DROP COLUMN \`refreshToken\`
        `);
    }

}

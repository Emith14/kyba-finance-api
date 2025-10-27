import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1761594222062 implements MigrationInterface {
    name = 'InitSchema1761594222062'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`usuarios\` CHANGE \`password\` \`password\` varchar(255) NULL
        `);
        await queryRunner.query(`
            ALTER TABLE \`usuarios\` DROP COLUMN \`refreshToken\`
        `);
        await queryRunner.query(`
            ALTER TABLE \`usuarios\`
            ADD \`refreshToken\` varchar(500) NULL
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`usuarios\` DROP COLUMN \`refreshToken\`
        `);
        await queryRunner.query(`
            ALTER TABLE \`usuarios\`
            ADD \`refreshToken\` varchar(255) NULL
        `);
        await queryRunner.query(`
            ALTER TABLE \`usuarios\` CHANGE \`password\` \`password\` varchar(255) NOT NULL
        `);
    }

}

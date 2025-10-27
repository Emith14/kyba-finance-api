import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1761588622608 implements MigrationInterface {
    name = 'InitSchema1761588622608'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE \`accesorios\` (
                \`id\` int NOT NULL AUTO_INCREMENT,
                \`categoria\` varchar(100) NOT NULL,
                \`nombre\` varchar(100) NOT NULL,
                \`costo_produccion\` decimal(10, 2) NOT NULL DEFAULT '0.00',
                \`stock\` int NOT NULL DEFAULT '0',
                \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
                \`dropId\` int NULL,
                \`gorraId\` int NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB
        `);
        await queryRunner.query(`
            CREATE TABLE \`gorras\` (
                \`id\` int NOT NULL AUTO_INCREMENT,
                \`nombre\` varchar(100) NOT NULL,
                \`codigo\` varchar(50) NULL,
                \`precio_mayoreo\` decimal(10, 2) NOT NULL,
                \`precio_menudeo\` decimal(10, 2) NOT NULL,
                \`costo_produccion\` decimal(10, 2) NOT NULL DEFAULT '0.00',
                \`stock\` int NOT NULL DEFAULT '0',
                \`imagen\` varchar(255) NULL,
                \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
                \`dropId\` int NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB
        `);
        await queryRunner.query(`
            CREATE TABLE \`drops\` (
                \`id\` int NOT NULL AUTO_INCREMENT,
                \`nombre\` varchar(100) NOT NULL,
                \`descripcion\` text NULL,
                \`fecha_inicio\` date NULL,
                \`fecha_fin\` date NULL,
                \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB
        `);
        await queryRunner.query(`
            CREATE TABLE \`gastos\` (
                \`id\` int NOT NULL AUTO_INCREMENT,
                \`tipo\` enum ('produccion', 'publicidad', 'otros') NOT NULL DEFAULT 'otros',
                \`categoria\` varchar(100) NULL,
                \`descripcion\` text NULL,
                \`monto\` decimal(10, 2) NOT NULL,
                \`fecha_gasto\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
                \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
                \`usuarioId\` int NULL,
                \`dropId\` int NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB
        `);
        await queryRunner.query(`
            CREATE TABLE \`usuarios\` (
                \`id\` int NOT NULL AUTO_INCREMENT,
                \`nombre\` varchar(100) NOT NULL,
                \`email\` varchar(255) NOT NULL,
                \`password\` varchar(255) NOT NULL,
                \`rol\` enum ('admin', 'encargado') NOT NULL DEFAULT 'admin',
                \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
                UNIQUE INDEX \`IDX_446adfc18b35418aac32ae0b7b\` (\`email\`),
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB
        `);
        await queryRunner.query(`
            CREATE TABLE \`ventas\` (
                \`id\` int NOT NULL AUTO_INCREMENT,
                \`cantidad\` int NOT NULL,
                \`tipo_venta\` enum ('mayoreo', 'menudeo') NOT NULL,
                \`total\` decimal(10, 2) NOT NULL,
                \`fecha_venta\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
                \`created_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
                \`usuarioId\` int NULL,
                \`gorraId\` int NULL,
                PRIMARY KEY (\`id\`)
            ) ENGINE = InnoDB
        `);
        await queryRunner.query(`
            ALTER TABLE \`accesorios\`
            ADD CONSTRAINT \`FK_4c90b21d874836fff3ffdf6f4b8\` FOREIGN KEY (\`dropId\`) REFERENCES \`drops\`(\`id\`) ON DELETE
            SET NULL ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE \`accesorios\`
            ADD CONSTRAINT \`FK_6d839d6b978fa1211b801eedccc\` FOREIGN KEY (\`gorraId\`) REFERENCES \`gorras\`(\`id\`) ON DELETE
            SET NULL ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE \`gorras\`
            ADD CONSTRAINT \`FK_8e04afd2e1a4841a1299214fac0\` FOREIGN KEY (\`dropId\`) REFERENCES \`drops\`(\`id\`) ON DELETE
            SET NULL ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE \`gastos\`
            ADD CONSTRAINT \`FK_03b9b6f9ce55fecf2d88be7d82c\` FOREIGN KEY (\`usuarioId\`) REFERENCES \`usuarios\`(\`id\`) ON DELETE
            SET NULL ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE \`gastos\`
            ADD CONSTRAINT \`FK_79d8e48a6c434051aebca48df94\` FOREIGN KEY (\`dropId\`) REFERENCES \`drops\`(\`id\`) ON DELETE
            SET NULL ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE \`ventas\`
            ADD CONSTRAINT \`FK_ffe890346eb72924c06ff4df0a7\` FOREIGN KEY (\`usuarioId\`) REFERENCES \`usuarios\`(\`id\`) ON DELETE
            SET NULL ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE \`ventas\`
            ADD CONSTRAINT \`FK_57f42273312ad47ef2b5bb53210\` FOREIGN KEY (\`gorraId\`) REFERENCES \`gorras\`(\`id\`) ON DELETE
            SET NULL ON UPDATE NO ACTION
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`ventas\` DROP FOREIGN KEY \`FK_57f42273312ad47ef2b5bb53210\`
        `);
        await queryRunner.query(`
            ALTER TABLE \`ventas\` DROP FOREIGN KEY \`FK_ffe890346eb72924c06ff4df0a7\`
        `);
        await queryRunner.query(`
            ALTER TABLE \`gastos\` DROP FOREIGN KEY \`FK_79d8e48a6c434051aebca48df94\`
        `);
        await queryRunner.query(`
            ALTER TABLE \`gastos\` DROP FOREIGN KEY \`FK_03b9b6f9ce55fecf2d88be7d82c\`
        `);
        await queryRunner.query(`
            ALTER TABLE \`gorras\` DROP FOREIGN KEY \`FK_8e04afd2e1a4841a1299214fac0\`
        `);
        await queryRunner.query(`
            ALTER TABLE \`accesorios\` DROP FOREIGN KEY \`FK_6d839d6b978fa1211b801eedccc\`
        `);
        await queryRunner.query(`
            ALTER TABLE \`accesorios\` DROP FOREIGN KEY \`FK_4c90b21d874836fff3ffdf6f4b8\`
        `);
        await queryRunner.query(`
            DROP TABLE \`ventas\`
        `);
        await queryRunner.query(`
            DROP INDEX \`IDX_446adfc18b35418aac32ae0b7b\` ON \`usuarios\`
        `);
        await queryRunner.query(`
            DROP TABLE \`usuarios\`
        `);
        await queryRunner.query(`
            DROP TABLE \`gastos\`
        `);
        await queryRunner.query(`
            DROP TABLE \`drops\`
        `);
        await queryRunner.query(`
            DROP TABLE \`gorras\`
        `);
        await queryRunner.query(`
            DROP TABLE \`accesorios\`
        `);
    }

}

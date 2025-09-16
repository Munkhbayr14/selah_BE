import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRemarkToAttendance1757488492741 implements MigrationInterface {
    name = 'AddRemarkToAttendance1757488492741'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "t_attendance" ("id" SERIAL NOT NULL, "c_userId" character varying, "c_latitude" double precision, "c_longitude" double precision, "c_timestamp" TIMESTAMP NOT NULL DEFAULT now(), "remark" text, CONSTRAINT "PK_f0a0b3969a61f812fc60ec714d3" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "t_attendance"`);
    }

}

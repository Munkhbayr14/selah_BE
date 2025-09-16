import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "t_attendance" })
export class Attendance {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'c_userId', nullable: true })
    userId: number;

    @Column({ type: 'double precision', name: 'c_latitude', nullable: true })
    latitude: number;

    @Column({ type: 'double precision', name: 'c_longitude', nullable: true })
    longitude: number;

    @CreateDateColumn({ name: 'c_timestamp' })
    timestamp: Date;
}

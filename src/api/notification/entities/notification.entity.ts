import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';

@Entity('t_notifications')
export class Notification {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'c_userId', nullable: true })
    userId: number;

    @Column({ name: "c_title", type: 'text', nullable: true })
    title: string;

    @Column({ name: "c_description", type: 'text', nullable: true })
    description: string;

    @CreateDateColumn({ name: "c_createdAt", type: 'timestamp' })
    createdAt: Date;

    @UpdateDateColumn({ name: "c_updatedAt", type: 'timestamp' })
    updatedAt: Date;
}
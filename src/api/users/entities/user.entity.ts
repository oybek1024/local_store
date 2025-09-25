import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Exclude } from "class-transformer";
import { TIMESTAMP } from "@/constants";
import { Roles } from "@/enums";
import { File } from "@api/files/entities/file.entity";

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({ nullable: true })
  username: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ default: false })
  blocked: boolean;

  @Column()
  @Exclude({ toPlainOnly: true })
  password: string;

  @Column({ type: "enum", enum: Roles, default: Roles.CONSUMER })
  role: Roles;

  @ManyToOne(() => File, (file) => file.id, { onDelete: "SET NULL" })
  @JoinColumn()
  avatar: File;

  @Column({ default: false })
  isDeleted: boolean;

  @Column({ type: TIMESTAMP, default: () => "CURRENT_TIMESTAMP" })
  updatedAt: Date;

  @Column({ type: TIMESTAMP, default: () => "CURRENT_TIMESTAMP" })
  createdAt: Date;

  @Column({
    type: TIMESTAMP,
    nullable: true,
  })
  deletedAt: Date;
}

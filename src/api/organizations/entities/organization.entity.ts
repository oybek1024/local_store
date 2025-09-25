import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TIMESTAMP } from "@/constants";
import { OrganizationType } from "@/enums";
import { User } from "@api/users/entities/user.entity";

@Entity("organizations")
export class Organization {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  inn: string;

  @Column({ default: false })
  verified: boolean;

  @Column({ nullable: true })
  category: string;

  @Column("text", { array: true, default: [] })
  contacts: string[];

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  lawAddress: string;

  @Column("jsonb", { nullable: true })
  location: { lat: number; long: number };

  @Column({
    type: "enum",
    enum: OrganizationType,
    default: OrganizationType.CONSUMER,
  })
  type: OrganizationType;

  @ManyToOne(() => User, (user) => user.id, { onDelete: "SET NULL" })
  @JoinColumn()
  owner: User;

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

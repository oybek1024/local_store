import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TIMESTAMP } from "@/constants";

@Entity("categories")
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  name_ru: string;

  @Column({ nullable: true })
  name_uz: string;

  @Column({ nullable: true })
  description_ru: string;

  @Column({ nullable: true })
  description_uz: string;

  @ManyToOne(() => Category, (ct) => ct.id, { onDelete: "SET NULL" })
  @JoinColumn()
  parent: Category;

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

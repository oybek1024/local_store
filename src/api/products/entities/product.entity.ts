import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Category } from "@api/categories/entities/category.entity";
import { File } from "@api/files/entities/file.entity";
import { TIMESTAMP } from "@/constants";
import { Organization } from "@api/organizations/entities/organization.entity";

@Entity("products")
export class Product {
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
  category: Category;

  @Column({ default: 0 })
  price: number;

  @ManyToOne(() => File, (file) => file.id, { onDelete: "SET NULL" })
  @JoinColumn()
  mainImage: File;

  @ManyToMany(() => File, (file) => file.products, {
    cascade: true,
  })
  @JoinTable()
  gallery: File[];

  @Column({ default: false })
  published: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @ManyToOne(() => Organization, (org) => org.id, { onDelete: "SET NULL" })
  @JoinColumn()
  supplier: Organization;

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

import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { TIMESTAMP } from "@/constants";
import { Product } from "@api/products/entities/product.entity";

@Entity("files")
export class File {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  filename: string;

  @Column()
  path: string;

  @Column()
  type: string;

  @Column()
  size: number;

  @ManyToMany(() => Product, (pr) => pr.gallery)
  products: Product[];

  @Column({ type: TIMESTAMP, default: () => "CURRENT_TIMESTAMP" })
  updatedAt: Date;

  @Column({ type: TIMESTAMP, default: () => "CURRENT_TIMESTAMP" })
  createdAt: Date;
}

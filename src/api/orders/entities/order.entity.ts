import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Product } from "@api/products/entities/product.entity";
import { TIMESTAMP } from "@/constants";
import { OrderStatus } from "@/enums";
import { Organization } from "@api/organizations/entities/organization.entity";

@Entity("orders")
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "enum", enum: OrderStatus, default: OrderStatus.PENDING })
  status: OrderStatus;

  @ManyToOne(() => Organization, (org) => org.id, { onDelete: "SET NULL" })
  @JoinColumn()
  consumer: Organization;

  @ManyToOne(() => Organization, (org) => org.id, { onDelete: "SET NULL" })
  @JoinColumn()
  supplier: Organization;

  @Column({ default: 0 })
  totalPrice: number;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  orderItems: OrderItem[];

  @Column({ type: TIMESTAMP, default: () => "CURRENT_TIMESTAMP" })
  updatedAt: Date;

  @Column({ type: TIMESTAMP, default: () => "CURRENT_TIMESTAMP" })
  createdAt: Date;
}

@Entity("order_items")
export class OrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: 0 })
  amount: number;

  @ManyToOne(() => Product, (pr) => pr.id, { onDelete: "SET NULL" })
  @JoinColumn()
  product: Product;

  @ManyToOne(() => Order, (order) => order.orderItems, { onDelete: "CASCADE" })
  order: Order;
}

@Entity("order_comments")
export class OrderComment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  comment: string;

  @Column({ type: "enum", enum: OrderStatus, default: OrderStatus.PENDING })
  status: OrderStatus;

  @ManyToOne(() => Order, (order) => order.id, { onDelete: "SET NULL" })
  @JoinColumn()
  order: Order;

  @Column({ type: TIMESTAMP, default: () => "CURRENT_TIMESTAMP" })
  createdAt: Date;
}

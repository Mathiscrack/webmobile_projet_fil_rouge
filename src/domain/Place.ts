import { Category } from "@domain/Category";
import { User } from "@domain/User";
import { decimalTransformer } from "@persistence/mariadb/decimalTransformer";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

export const placeStatuses = ["NEW", "CONFIRMED", "ARCHIVED", "REJECTED"] as const;
export type PlaceStatus = (typeof placeStatuses)[number];

@Entity()
export class Place {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    name!: string;

    @Column({type: "text", default: ""})
    tips!: string;

    @Column()
    photoPath!: string;

    @Column({type: "decimal", precision: 9, scale: 6, transformer: decimalTransformer})
    latitude!: number;

    @Column({type: "decimal", precision: 9, scale: 6, transformer: decimalTransformer})
    longitude!: number;

    @Column()
    hasWifi!: boolean;

    @Column()
    hasPowerOutlets!: boolean;

    @Column({type: "enum", enum: placeStatuses})
    status!: PlaceStatus;

    @CreateDateColumn()
    createdAt!: Date;

    @ManyToOne(() => User)
    author!: User;

    @ManyToOne(() => Category)
    category!: Category;
}
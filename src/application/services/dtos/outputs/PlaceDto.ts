import { CategoryDto } from "@application/services/dtos/outputs/CategoryDto";
import { Place, PlaceStatus } from "@domain/Place";
import { User } from "@domain/User";

export class PlaceAuthorDto {
    readonly id: string;
    readonly nickname: string;

    constructor(author: User) {
        this.id = author.id;
        this.nickname = author.nickname;
    }
}

export class PlaceDto {
    readonly id: string;
    readonly name: string;
    readonly tips: string;
    readonly photoPath: string;
    readonly latitude: number;
    readonly longitude: number;
    readonly hasWifi: boolean;
    readonly hasPowerOutlets: boolean;
    readonly status: PlaceStatus;
    readonly createdAt: Date;
    readonly author: PlaceAuthorDto;
    readonly category: CategoryDto;

    constructor(place: Place) {
        this.id = place.id;
        this.name = place.name;
        this.tips = place.tips;
        this.photoPath = place.photoPath;
        this.latitude = place.latitude;
        this.longitude = place.longitude;
        this.hasWifi = place.hasWifi;
        this.hasPowerOutlets = place.hasPowerOutlets;
        this.status = place.status;
        this.createdAt = place.createdAt;
        this.author = new PlaceAuthorDto(place.author);
        this.category = new CategoryDto(place.category);
    }
}
import { NotFoundError } from "@application/errors/NotFoundError";
import { PlaceDto } from "@application/services/dtos/outputs/PlaceDto";
import { Category } from "@domain/Category";
import { Place } from "@domain/Place";
import { User } from "@domain/User";
import { In, Repository } from "typeorm";

export class PlaceService {
    private readonly placeRepo: Repository<Place>;
    private readonly userRepo: Repository<User>;
    private readonly categoryRepo: Repository<Category>;
    
    constructor(placeRepo: Repository<Place>, userRepo: Repository<User>, categoryRepo: Repository<Category>) {
        this.placeRepo = placeRepo;
        this.userRepo = userRepo;
        this.categoryRepo = categoryRepo;
    }

    async list(): Promise<Array<PlaceDto>> {
        const places: Array<Place> = await this.placeRepo.find({
            where: {status: In(["NEW", "CONFIRMED"])},
            relations: {author: true, category:true},
            order: {createdAt: "DESC"},
        })

        return places.map((p) => new PlaceDto(p));
    }

    async getById(placeId: string): Promise<PlaceDto> {
        const place = await this.placeRepo.findOne({
            where: {id: placeId},
            relations: {author: true, category:true},
        });

        if (!place) {
            throw new NotFoundError("Place not found");
        }

        return new PlaceDto(place);
    }
}
import { PlaceService } from "@application/services/PlaceService";
import { Category } from "@domain/Category";
import { Place } from "@domain/Place";
import { User } from "@domain/User";
import { dataSource } from "@persistence/mariadb/dataSource";
import { GetPlaceByIdController } from "@presentation/http/controllers/places/GetPlaceByIdController";
import { ListPlacesController } from "@presentation/http/controllers/places/ListPlacesController";
import { authenticateMiddleware } from "@presentation/http/middlewares/authenticateMiddleware";
import { Hono } from "hono";
import { Repository } from "typeorm";

const placeRepo: Repository<Place> = dataSource.getRepository(Place);
const userRepo: Repository<User> = dataSource.getRepository(User);
const categoryRepo: Repository<Category> = dataSource.getRepository(Category);
const placeService: PlaceService = new PlaceService(placeRepo, userRepo, categoryRepo);

const listPlaces = new ListPlacesController(placeService);
const getPlaceById = new GetPlaceByIdController(placeService);

export const placeRoutes = new Hono();

placeRoutes.use(authenticateMiddleware);
placeRoutes.get("/", (c) => listPlaces.handle(c));
placeRoutes.get("/:id", (c) => getPlaceById.handle(c));
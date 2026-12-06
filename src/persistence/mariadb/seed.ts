import { Category } from "@domain/Category";
import { Place } from "@domain/Place";
import { User } from "@domain/User";
import type { DataSource, Repository } from "typeorm";

export async function seed(dataSource: DataSource): Promise<void> {
    await seedCategory(dataSource);
    await seedUser(dataSource);
    await seedPlace(dataSource);
}

const DEFAULT_CATEGORIES = [
    {name : "Local library", icon : "local_library"},
    {name : "School", icon : "school"},
    {name : "Local cafe", icon : "local_cafe"},
    {name : "Groups", icon : "groups"},
    {name : "Park", icon : "park"}
];

const DEFAULT_USERS = [
    await User.register(
        "moderator@topspot.dev",
        "moderator",
        "moderator-demo-pwd",
        "moderator",
    ),
    await User.register(
        "contributor@topspot.dev",
        "contributor",
        "contributor-demo-pwd",
        "contributor",
    )
];

async function seedCategory(dataSource : DataSource): Promise<void> {
    const categoryRepo: Repository<Category> = dataSource.getRepository(Category);

    if ((await categoryRepo.count()) > 0) {
        console.log("Default categories already in the database");
        return;
    }

    await categoryRepo.save(DEFAULT_CATEGORIES.map((c) => categoryRepo.create(c)));
    console.log("Default categories created");
}

async function seedUser(dataSource: DataSource): Promise<void> {
    const userRepo: Repository<User> = dataSource.getRepository(User);
    
    if ((await userRepo.count()) > 0) {
        console.log("Default users already in the database");
        return;
    }

    await userRepo.save(DEFAULT_USERS);
    console.log("Default users created");
}

async function seedPlace(dataSource: DataSource): Promise<void> {
    const placeRepository: Repository<Place> = dataSource.getRepository(Place);
    const categoryRepository: Repository<Category> = dataSource.getRepository(Category);
    const userRepository: Repository<User> = dataSource.getRepository(User);
    
    const alreadySeeded: boolean = (await placeRepository.count()) > 0;
    if (alreadySeeded) {
        return;
    }

    const author: User | null = await userRepository.findOneBy({
        email: "contributor@topspot.dev",
    });
    const library: Category | null = await categoryRepository.findOneBy({
        name: "Local library",
    });
    const cafe: Category | null = await categoryRepository.findOneBy({
        name: "Local cafe",
    });
    
    if (!author || !library || !cafe) {
        return;
    }

    await placeRepository.save([
        {
            name: "BU Lettres et Sciences Humaines",
            tips: "Calme en semaine, souvent complet en période de révisions.",
            photoPath: "seed-bu-lettres.jpg",
            latitude: 48.6625,
            longitude: 6.1721,
            hasWifi: true,
            hasPowerOutlets: true,
            author,
            category: library,
        },
        {
            name: "Café des Artistes",
            tips: "Petites tables, prises limitées aux tables du fond.",
            photoPath: "seed-cafe-des-artistes.jpg",
            latitude: 48.6937,
            longitude: 6.1834,
            hasWifi: true,
            hasPowerOutlets: false,
            author,
            category: cafe,
        },
    ]);
}
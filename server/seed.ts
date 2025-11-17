import { storage } from "./storage";

async function seed() {
  console.log("Seeding database...");

  const categories = [
    { name: "Electronics", description: "Consumer electronics, computers, and accessories" },
    { name: "Fashion & Apparel", description: "Clothing, shoes, and fashion accessories" },
    { name: "Home & Garden", description: "Furniture, decor, and gardening supplies" },
    { name: "Food & Beverage", description: "Packaged foods, beverages, and ingredients" },
    { name: "Health & Beauty", description: "Personal care, cosmetics, and wellness products" },
    { name: "Sports & Outdoors", description: "Athletic equipment, outdoor gear, and fitness" },
    { name: "Office Supplies", description: "Business equipment, stationery, and office furniture" },
    { name: "Toys & Games", description: "Children's toys, games, and entertainment" },
    { name: "Automotive", description: "Auto parts, accessories, and maintenance supplies" },
    { name: "Industrial Equipment", description: "Manufacturing equipment and industrial supplies" }
  ];

  for (const category of categories) {
    try {
      await storage.createCategory(category);
      console.log(`Created category: ${category.name}`);
    } catch (error) {
      console.log(`Category ${category.name} already exists, skipping...`);
    }
  }

  console.log("Seeding complete!");
}

seed().catch(console.error);

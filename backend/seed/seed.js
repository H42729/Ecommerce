
const { seedBrand } = require("./Brand");
const { seedCategory } = require("./Category");
const { seedProduct } = require("./Product");
const { seedUser } = require("./User");
const { seedAddress } = require("./Address");
const { seedWishlist } = require("./Wishlist");
const { seedCart } = require("./Cart");
const { seedReview } = require("./Review");
const { seedOrder } = require("./Order");
const { connectToDB } = require("../database/db");
const mongoose = require("mongoose");

const seedData = async () => {
  try {
    await connectToDB();
    console.log("Seed [started] please wait...");

    const seedFunctions = [
      { name: "Brand", fn: seedBrand },
      { name: "Category", fn: seedCategory },
      { name: "Product", fn: seedProduct },
      { name: "User", fn: seedUser },
      { name: "Address", fn: seedAddress },
      { name: "Wishlist", fn: seedWishlist },
      { name: "Cart", fn: seedCart },
      { name: "Review", fn: seedReview },
      { name: "Order", fn: seedOrder },
    ];

    for (const { name, fn } of seedFunctions) {
      try {
        console.log(`Clearing old data and seeding ${name}...`);

       
        const collection = mongoose.connection.collection(name.toLowerCase());
        await collection.deleteMany({});
        console.log(`${name}: Old data deleted.`); 
        await fn();
        console.log(`${name} seeded successfully.`);
      } catch (error) {
        console.error(`Error seeding ${name}:`, error.message);
      }
    }

    console.log("Seed completed.");
  } catch (error) {
    console.error("Error during seeding process:", error.message, error);
  } finally {
    console.log("Closing database connection...");
    await mongoose.disconnect();
    console.log("Database connection closed.");
    process.exit(0);
  }
};

seedData();

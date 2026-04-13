const Category = require("../models/Category");
const { ObjectId } = require("mongodb")
const categories = [
  { _id: new ObjectId ("64b7e7dce9c72a12345678a6"), name: "smartphones" },
  { _id: new ObjectId ("64b7e7dce9c72a1234567896"), name: "laptops" },
  { _id: new ObjectId ("65a7e24602e12c44f599442a"), name: "tablets" },
  { _id: new ObjectId ("65a7e24602e12c44f599442f"), name: "skincare" },
  
  { _id: new ObjectId ("65a7e24602e12c44f5994430"), name: "groceries" },
  { _id: new ObjectId ("65a7e24602e12c44f5994431"), name: "home-decoration" },
  { _id: new ObjectId ("65a7e24602e12c44f5994432"), name: "headphones" },
  { _id: new ObjectId ("65a7e24602e12c44f5994433"), name: "tops" },
  { _id: new ObjectId ("65a7e24602e12c44f5994434"), name: "womens-dresses" },
  { _id: new ObjectId ("65a7e24602e12c44f5994435"), name: "womens-shoes" },
  { _id: new ObjectId ("65a7e24602e12c44f5994436"), name: "mens-shirts" },
  { _id: new ObjectId ("65a7e24602e12c44f5994437"), name: "mens-shoes" },
  { _id: new ObjectId ("65a7e24602e12c44f5994438"), name: "mens-watches" },
  { _id: new ObjectId ("65a7e24602e12c44f5994439"), name: "womens-watches" },
  { _id: new ObjectId ("65a7e24602e12c44f599443a"), name: "womens-bags" },
  { _id: new ObjectId ("65a7e24602e12c44f599443b"), name: "womens-jewellery" },
  { _id: new ObjectId ("65a7e24602e12c44f599443c"), name: "sunglasses" },
  { _id: new ObjectId ("65a7e24602e12c44f599443d"), name: "automotive" },
  { _id: new ObjectId ("65a7e24602e12c44f599443e"), name: "motorcycle" },
  { _id: new ObjectId ("65a7e24602e12c44f599443f"), name: "lighting" },
];

exports.seedCategory = async () => {
  try {
    await Category.insertMany(categories);
   // console.log("Category seeded successfully");
  } catch (error) {
    console.error("Error seeding categories:", error.message);
  }
};

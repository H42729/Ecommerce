const { ObjectId } = require("mongodb"); // Use Mongoose's ObjectId if using Mongoose
const Order = require("../models/Order");



const orders = [
  {
    _id: new ObjectId(),
    user:new ObjectId("65b8e564ea5ce114184ccb96"),
    item: [
      {
        _id: new ObjectId(),
        user:new ObjectId("65b8e564ea5ce114184ccb96"),
        product: {
          _id:new ObjectId("65a7e45902e12c44f5994454"),
          title: "Samsung Galaxy Book",
          description:
            "Samsung Galaxy Book S (2020) Laptop With Intel Lakefield Chip, 8GB of RAM Launched",
          price: 1499,
          discountPercentage: 4.15,
          stockQuantity: 50,
          brand: { _id:new ObjectId("65a7e20102e12c44f59943db"), name: "Samsung" },
          category:new ObjectId("65a7e24602e12c44f599442d"),
          thumbnail: "https://cdn.dummyjson.com/product-images/7/thumbnail.jpg",
          images: [
            "https://cdn.dummyjson.com/product-images/7/1.jpg",
            "https://cdn.dummyjson.com/product-images/7/2.jpg",
            "https://cdn.dummyjson.com/product-images/7/3.jpg",
            "https://cdn.dummyjson.com/product-images/7/thumbnail.jpg",
          ],
          isDeleted: false,
          updatedAt: new Date(),
        },
        quantity: 1,
      },
    ],
    address: [
      {
        _id:new ObjectId("65c26398e1e1a2106ac8fbd5"),
        user:new ObjectId("65b8e564ea5ce114184ccb96"),
        street: "main 11th",
        city: "Indrapuram",
        state: "Uttar Pradesh",
        phoneNumber: "9452571272",
        postalCode: "201012",
        country: "India",
        type: "Home",
      },
    ],
    status: "Pending",
    paymentMode: "CARD",
    total: 1509.55,
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId("65b8e564ea5ce114184ccb96"),
    item: [
      {
        _id: new ObjectId(),
        user:new ObjectId("65b8e564ea5ce114184ccb96"),
        product: {
          _id:new ObjectId("65a7e45902e12c44f599445d"),
          title: "Hyaluronic Acid Serum",
          description:
            "L'Oréal Paris introduces Hyaluron Expert Replumping Serum formulated with 1.5% Hyaluronic Acid",
          price: 19,
          discountPercentage: 13.31,
          stockQuantity: 110,
          brand: { _id:new ObjectId("65a7e20102e12c44f59943e6"), name: "L'Oreal Paris" },
          category:new ObjectId("65a7e24602e12c44f599442f"),
          thumbnail: "https://cdn.dummyjson.com/product-images/16/thumbnail.jpg",
          images: [
            "https://cdn.dummyjson.com/product-images/16/1.png",
            "https://cdn.dummyjson.com/product-images/16/2.webp",
            "https://cdn.dummyjson.com/product-images/16/3.jpg",
            "https://cdn.dummyjson.com/product-images/16/4.jpg",
            "https://cdn.dummyjson.com/product-images/16/thumbnail.jpg",
          ],
          isDeleted: false,
        },
        quantity: 2,
      },
    ],
    address: [
      {
        _id: new ObjectId("65c26398e1e1a2106ac8fbd5"),
        user:new ObjectId("65b8e564ea5ce114184ccb96"),
        street: "main 11th",
        city: "Indrapuram",
        state: "Uttar Pradesh",
        phoneNumber: "9452571272",
        postalCode: "201012",
        country: "India",
        type: "Home",
      },
    ],
    status: "Pending",
    paymentMode: "COD",
    total: 84.55,
    createdAt: new Date(),
  },
];

exports.seedOrder = async () => {
  try {
    await Order.deleteMany(); // Clear existing orders
    await Order.insertMany(orders);
    //console.log("Orders seeded successfully");
  } catch (error) {
    console.error("Error seeding orders:", error.message, error);
  }
};

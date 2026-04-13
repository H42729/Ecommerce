const { ObjectId } = require("mongodb");
const Cart = require("../models/Cart");

const cartItems = [
  {
    _id: new ObjectId(),
    user:new ObjectId("65b8e564ea5ce114184ccb96"),
    product:new ObjectId("65a7e45902e12c44f5994453"),
    quantity: 1,
  },
  {
    _id:new ObjectId(),
    user:new ObjectId("65b8e564ea5ce114184ccb96"),
    product:new ObjectId("65a7e45902e12c44f599445d"),
    quantity: 4,
  },
  {
    _id:  new ObjectId(),
    user:new ObjectId("65b8e564ea5ce114184ccb96"),
    product:new ObjectId("65a7e45902e12c44f59944a1"),
    quantity: 2,
  },
];

exports.seedCart = async () => {
  try {
    await Cart.deleteMany();
    await Cart.insertMany(cartItems);
   // console.log("Cart seeded successfully");
  } catch (error) {
    console.error("Error seeding cart:", error.message, error);
  }
};
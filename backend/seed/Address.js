const { ObjectId } = require("mongodb")
const Address = require("../models/Address");

const addresses = [
  {
    _id:new ObjectId(),
    user:new ObjectId("65b8e564ea5ce114184ccb96"),
    street: "main 11th",
    city: "Indrapuram",
    state: "Uttar Pradesh",
    phoneNumber: "9452571272",
    postalCode: "201012",
    country: "India",
    type: "Home",
    __v: 0,
  },
  {
    _id: new ObjectId(),
    user:new ObjectId("65b8e564ea5ce114184ccb96"),
    street: "main 18th",
    city: "Noida",
    state: "Uttar Pradesh",
    phoneNumber: "9846286159",
    postalCode: "301273",
    country: "India",
    type: "Buisness",
    __v: 0,
  },
];

exports.seedAddress = async () => {
  try {
    await Address.insertMany(addresses);
   // console.log("Address seeded successfully");
  } catch (error) {
    console.error("Error seeding addresses:", error.message, error);
  }
};
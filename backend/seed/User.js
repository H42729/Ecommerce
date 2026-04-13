const User = require("../models/User");
const { ObjectId } = require("mongodb");

const users = [
 
  {
    _id: new ObjectId(),
    name: "rishibakshi",
    email: "demo2@gmail.com",
    password: '$2a$10$tosjkprqtomSah0VJNyKi.TIv1JU65pl1i1IJ6wUttjYw.ENF99jG',
    isVerified: true,
    isAdmin: false,
    __v: 0,
  },
];

exports.seedUser = async () => {
  try {
    await User.insertMany(users);
    //console.log("User seeded successfully");
  } catch (error) {
    console.error("Error seeding user:", error);
  }
};


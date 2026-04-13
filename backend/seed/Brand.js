const Brand = require("../models/Brand");
const { ObjectId } = require("mongodb")


const brands = [
  { _id:new ObjectId ("64b7e7dce9c72a1234567876"), name: "Apple" },
  { _id:new ObjectId ("6776992cbd2138b7f1951a72"), name: "Samsung" },
  { _id:new ObjectId ("6774f07cf83b3f5718d0e21d"), name: "OPPO" },
  { _id:new ObjectId ("67753136acaca57529e7210e"), name: "Oneplus" },
  { _id:new ObjectId ("65b8e564ea5ce114184ccb10"), name: "Realme" },
  { _id:new ObjectId ("65b8e564ea5ce114184ccb11"), name: "Motorola" },
  { _id:new ObjectId ("65b8e564ea5ce114184ccb12"), name: "Vivo" },

  { _id:new ObjectId ("65a7e45902e12c44f599445d"), name: "Acer" },
  { _id:new ObjectId ("65a7e45902e12c44f599445e"), name: "Lenovo" },
  { _id:new ObjectId ("65a7e45902e12c44f599445f"), name: "HP" },
  { _id:new ObjectId ("65a7e45902e12c44f599445b"), name: "Asus" },
  { _id:new ObjectId ("507f1f77bcf86cd799439011"), name: "Dell" },
  { _id:new ObjectId ("65c26398e1e1a2106ac8fbd5"), name: "Aashrivaad" },
  { _id:new ObjectId ("65c26398e1e1a2106ac8fbd6"), name: "Unibic" },
  { _id:new ObjectId ("65c26398e1e1a2106ac8fbd7"), name: "3 Roses Tea" },
  { _id:new ObjectId ("65c26398e1e1a2106ac8fbd8"), name: "Maggi " },
  { _id:new ObjectId ("65c26398e1e1a2106ac8fbd9"), name: "Meera" },
  { _id:new ObjectId ("65a7e20102e12c44f59943ea"), name: "Surf Excel" },
  { _id:new ObjectId ("65a7e20102e12c44f59943eb"), name: "Boult" },
  { _id:new ObjectId ("65a7e20102e12c44f59943ec"), name: "Fastrack" },
  { _id:new ObjectId ("65a7e20102e12c44f59943ed"), name: "Boat" },
  { _id:new ObjectId ("65a7e20102e12c44f59943ee"), name: "Noise" },
  { _id:new ObjectId ("65a7e20102e12c44f59943ef"), name: "Titan" },
  { _id:new ObjectId ("65a7e20102e12c44f59943f0"), name: "Allen Solly" },
  { _id:new ObjectId ("65a7e20102e12c44f59943f1"), name: "Black & White" },
  { _id:new ObjectId ("65a7e20102e12c44f59943f2"), name: "US Polo" },
  { _id:new ObjectId ("65a7e20102e12c44f59943f3"), name: "Puma" },
  { _id:new ObjectId ("65a7e20102e12c44f59943f4"), name: "Men Printed Round Neck" },
 
  { _id:new ObjectId ("65a7e20102e12c44f59943f7"), name: "Furr by Pee" },
  { _id:new ObjectId ("65a7e20102e12c44f59943f8"), name: "Jawa 42" },
  { _id:new ObjectId ("65a7e20102e12c44f59943f9"), name: "Hero Super Splendor" },
  { _id:new ObjectId ("65a7e20102e12c44f59943fa"), name: "Hero XTREME 125R" },
  { _id:new ObjectId ("65a7e20102e12c44f59943fb"), name: "Hero Glamour" },
  { _id:new ObjectId ("65a7e20102e12c44f59943fc"), name: "Hero Xtreme 160R 4v" },
  { _id:new ObjectId ("65a7e20102e12c44f59943fd"), name: "Meera" },
  { _id:new ObjectId ("65a7e20102e12c44f59943fe"), name: "Tata Coffee" },
  { _id:new ObjectId ("65a7e20102e12c44f59943ff"), name: "Himalaya" },
  { _id:new ObjectId ("65a7e20102e12c44f5994400"), name: "Frooti" },
  { _id:new ObjectId ("65a7e20102e12c44f5994401"), name: "Nimyle" },
  { _id:new ObjectId ("65a7e20102e12c44f5994402"), name: "Fire Boltt" },
  { _id:new ObjectId ("65a7e20102e12c44f5994403"), name: "Pebble" },
  { _id:new ObjectId ("65a7e20102e12c44f5994404"), name: "Muuchstac" },
  { _id:new ObjectId ("65a7e20102e12c44f5994405"), name: "Deconstruct" },
  { _id:new ObjectId ("65a7e20102e12c44f5994406"), name: "JBL" },
  { _id:new ObjectId ("65a7e20102e12c44f5994407"), name: "Ptron" },
  { _id:new ObjectId ("65a7e20102e12c44f5994408"), name: "Skull candy" },
  { _id:new ObjectId ("65a7e20102e12c44f5994409"), name: "Nike" },
  { _id:new ObjectId ("65a7e20102e12c44f599440a"), name: "Adidas" },
  { _id:new ObjectId ("65a7e20102e12c44f599440b"), name: "Campus" },
  { _id:new ObjectId ("65a7e20102e12c44f599440c"), name: "Wooland" },

  { _id:new ObjectId ("65a7e20102e12c44f599440e"), name: "Redmi" },
  { _id:new ObjectId ("65a7e20102e12c44f599440f"), name: "Honor" },
  { _id:new ObjectId ("65a7e20102e12c44f5994410"), name: "Hisense" },
  { _id:new ObjectId ("65a7e20102e12c44f5994411"), name: "Vu" },
  { _id:new ObjectId ("65a7e20102e12c44f5994412"), name: "Lg" },
  { _id:new ObjectId ("65a7e20102e12c44f5994413"), name: "Thomson" },
  { _id:new ObjectId ("65a7e20102e12c44f5994414"), name: "Tcl" },
  { _id:new ObjectId ("65a7e20102e12c44f5994415"), name: "Sony" },
  { _id:new ObjectId ("65a7e20102e12c44f5994416"), name: "Godrej" },
  { _id:new ObjectId ("65a7e20102e12c44f5994417"), name: "Whirlpool" },
  { _id:new ObjectId ("65a7e20102e12c44f5994418"), name: "Voltas" },
  { _id:new ObjectId ("65a7e20102e12c44f5994419"), name: "Bosch" },
  { _id:new ObjectId ("65a7e20102e12c44f599441a"), name: "Panasonic" },
  { _id:new ObjectId ("65a7e20102e12c44f599441b"), name: "too" },
  { _id:new ObjectId ("65a7e20102e12c44f599441c"), name: "W1209 DC12V" },
  { _id:new ObjectId ("65a7e20102e12c44f599441d"), name: "TC Reusable" },
  { _id:new ObjectId ("65a7e20102e12c44f599441e"), name: "Neon LED Light" },
  { _id:new ObjectId ("65a7e20102e12c44f599441f"), name: "METRO 70cc Motorcycle - MR70" },
  { _id:new ObjectId ("65a7e20102e12c44f5994420"), name: "BRAVE BULL" },
  { _id:new ObjectId ("65a7e20102e12c44f5994421"), name: "shock absorber" },
  { _id:new ObjectId ("65a7e20102e12c44f5994422"), name: "JIEPOLLY" },
  { _id:new ObjectId ("65a7e20102e12c44f5994423"), name: "Xiangle" },
  { _id:new ObjectId ("65a7e20102e12c44f5994424"), name: "lightingbrilliance" },
  { _id:new ObjectId ("65a7e20102e12c44f5994425"), name: "Ifei Home" },
  { _id:new ObjectId ("65a7e20102e12c44f5994426"), name: "DADAWU" },
  { _id:new ObjectId ("65a7e20102e12c44f5994427"), name: "YIOSI" },
];

exports.seedBrand = async () => {
  try {
    await Brand.insertMany(brands);
    //console.log('Brand seeded successfully');
  } catch (error) {
    console.error("Error seeding brands:", error.message);
  }
};


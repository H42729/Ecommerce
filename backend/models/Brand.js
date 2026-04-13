const mongoose=require("mongoose")
const {Schema}=mongoose

const brandSchema = new mongoose.Schema({
    name: String,
    brand: { type: String }, // Store brand as a string
    price: Number
});


module.exports=mongoose.model("Brand",brandSchema)


const mongoose=require("mongoose")
const {Schema}=mongoose



const categorySchema = new Schema({
    name: { type: String, required: true },
    category: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Category", 
        required: true 
    }
});


module.exports=mongoose.model("Category",categorySchema)




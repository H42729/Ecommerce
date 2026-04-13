const Brand=require("../models/Brand")

// exports.getAll=async(req,res)=>{
//     try {
//         const result=await Brand.find({})
//         res.status(200).json(result)
//     } catch (error) {
//         console.log(error);
//         res.status(500).json({message:"Error fetching brands"})
//     }
// }


// exports.getAll = async (req, res) => {
//     try {
//         console.log("Fetching all brands..."); // Log API request
        
//         const result = await Brand.find({});
        
//         if (!result.length) {
//             return res.status(404).json({ message: "No brands found" }); // Handle empty DB response
//         }

//         res.status(200).json(result);
//     } catch (error) {
//         console.error("Error fetching brands:", error); // Use console.error for proper error logging
//         res.status(500).json({
//             message: "Error fetching brands",
//             error: error.message, // Provide error details
//         });
//     }
// };


exports.getAll = async (req, res) => {
    try {
        console.log("Fetching all brands..."); 
        
        const brands = await Brand.find().lean(); 
        
        if (!brands.length) {
            return res.status(404).json({ message: "No brands found" }); 
        }

        res.status(200).json(brands);
    } catch (error) {
        console.error("Error fetching brands:", error); 
        res.status(500).json({
            message: "Error fetching brands",
            error: error.message, 
        });
    }
};




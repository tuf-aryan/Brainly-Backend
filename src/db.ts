import mongoose from "mongoose"


 export const connectDB = async( )=>{
    await mongoose.connect('mongodb+srv://aryangupta:uIwXm7m5QX81YlVM@codecupid.3fce0gn.mongodb.net/brainly')
    console.log(
        "succesfully connected"
    )
}



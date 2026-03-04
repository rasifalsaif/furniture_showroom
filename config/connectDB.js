// import mongoose from "mongoose";

// const connectDB = async () =>{
//     try {

//         mongoose.connection.on('connected', ()=> console.log
//         ("Database Connected")
//         );

//         await mongoose.connect(`${process.env.MONGODB_URI}/ecoHome`)

//     } catch (error) {
//         console.error(error.message);
//     }
// }

// export default connectDB;




import mongoose from "mongoose";

const connectDB = async () => {
    try {
        // Event listener for a successful connection
        mongoose.connection.on('connected', () => 
            console.log("✅ MongoDB Database Connected")
        );

        // Safety check for the environment variable
        if (!process.env.MONGODB_URI) {
            console.error("❌ Error: MONGODB_URI is missing in your .env file");
            return;
        }

        // Connecting to the specific 'ecoHome' database
        await mongoose.connect(`${process.env.MONGODB_URI}/ecoHome`);

    } catch (error) {
        console.error(`❌ Database Connection Failed: ${error.message}`);
        process.exit(1); // Exit process with failure
    }
}

export default connectDB;
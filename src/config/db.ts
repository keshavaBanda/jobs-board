const mongoose = require('mongoose');

const connectDB = async ():Promise<void> => {
    try {
        await mongoose.connect(process.env.mongodbURI);
        console.log("MongoDB connection successfully done")
    } catch (error) {
        console.error("MongoDb Connection Error ===>>>", error);
        process.exit();
    }
}

// export default connectDB;
module.exports = connectDB;
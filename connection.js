import mongoose from "mongoose";

const mongoDbConnection = (url) => {
    return mongoose.connect(url);
}

export default mongoDbConnection;
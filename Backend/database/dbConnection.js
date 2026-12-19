import mongoose from "mongoose";

let cached = global._mongo;
if (!cached) cached = global._mongo = { conn: null, promise: null };

export const dbConnection = async () => {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGO_URI, {
        dbName: "Hospital_Management_System",
        bufferCommands: false,
        serverSelectionTimeoutMS: 8000,
      })
      .then((m) => {
        console.log("Connected to database");
        return m;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null; // agli request par dobara try hoga
    console.log(`some error occured while connecting to datbase: ${err}`);
    throw err;
  }

  return cached.conn;
};

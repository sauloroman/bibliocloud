import mongoose from "mongoose";

export interface MongoConnectionOptions {
  mongoUri: string;
  dbName: string;
}

export class MongoDatabase {

  public static async connect(options: MongoConnectionOptions): Promise<boolean> {
    const { dbName, mongoUri } = options;

    try {
      await mongoose.connect(mongoUri, { dbName })

      console.log(`MongoDB connected to database "${dbName}"`);
      return true;
    } catch (error) {
      console.error('MongoDB connection error:', error);
      throw error;
    }
  }

  public static async disconnect(): Promise<void> {
    await mongoose.disconnect();
  }

}
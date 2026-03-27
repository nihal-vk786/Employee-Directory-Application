import { MongoClient, Db, ObjectId } from "mongodb";

class DatabaseConnection {
  private client: MongoClient | null = null;
  private db: Db | null = null;

  async connect(uri: string): Promise<void> {
    try {
      this.client = new MongoClient(uri, {
        retryWrites: true,
        w: "majority",
      });

      await this.client.connect();
      this.db = this.client.db("employee-directory");

      // Verify connection
      await this.db.admin().ping();
      console.log(`Connected to MongoDB database: employee-directory`);

      // Create collections if they don't exist
      await this.initializeCollections();
    } catch (error) {
      console.error("Failed to connect to MongoDB:", error);
      throw error;
    }
  }

  private async initializeCollections(): Promise<void> {
    if (!this.db) throw new Error("Database not initialized");

    const collections = await this.db.listCollections().toArray();
    const collectionNames = collections.map((c) => c.name);

    if (!collectionNames.includes("employees")) {
      await this.db.createCollection("employees");
      console.log("Created 'employees' collection");
    }

    if (!collectionNames.includes("departments")) {
      await this.db.createCollection("departments");
      console.log("Created 'departments' collection");
    }
  }

  getDb(): Db {
    if (!this.db) throw new Error("Database not initialized");
    return this.db;
  }

  getClient(): MongoClient {
    if (!this.client) throw new Error("MongoDB client not initialized");
    return this.client;
  }

  async disconnect(): Promise<void> {
    try {
      if (this.client) {
        await this.client.close();
        console.log("Disconnected from MongoDB");
      }
    } catch (error) {
      console.error("Error disconnecting from MongoDB:", error);
      throw error;
    }
  }

  isConnected(): boolean {
    return this.client !== null && this.db !== null;
  }
}

export const databaseConnection = new DatabaseConnection();

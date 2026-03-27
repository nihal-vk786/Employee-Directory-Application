import express from "express";
import { ApolloServer } from "apollo-server-express";
import cors from "cors";
import { typeDefs } from "@/graphql/schema";
import { resolvers } from "@/graphql/resolvers";
import { databaseConnection } from "@/config/database";
import { config } from "@/config/environment";
import { logger } from "@/utils/logger";
import { errorHandler } from "@/middleware/errorHandler";
import { GraphQLContext } from "@/types/api.types";

async function startServer() {
  const app = express();

  // Request logging middleware
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
  });

  // CORS configuration
  const allowedOrigins = [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:3002",
    "http://localhost:3003",
    "http://localhost:4000",
    "http://localhost:8080",
  ];

  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow requests with no origin (same-origin requests)
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error("Not allowed by CORS"));
        }
      },
      methods: ["GET", "POST", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      credentials: true,
    })
  );

  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));

  // Health check endpoint
  app.get("/health", (req, res) => {
    res.json({
      status: "OK",
      timestamp: new Date().toISOString(),
      environment: config.nodeEnv,
    });
  });

  try {
    // Connect to database
    await databaseConnection.connect(
      config.mongoUri || "mongodb://localhost:27017/employee-directory"
    );

    // Create Apollo Server
    const server = new ApolloServer({
      typeDefs,
      resolvers,
      context: ({ req, res }): GraphQLContext => ({ req, res }),
      formatError: (error) => {
        logger.error("GraphQL Error:", {
          message: error.message,
          locations: error.locations,
          path: error.path,
          stack: error.stack,
        });

        return {
          message: error.message,
          locations: error.locations,
          path: error.path,
          ...(config.isDevelopment && { stack: error.stack }),
        };
      },
      debug: true,
      introspection: true,
      nodeEnv: config.nodeEnv,
      csrfPrevention: false, // Disable CSRF for development
    });

    console.log("Apollo Server initialized with:", {
      debug: true,
      nodeEnv: config.nodeEnv,
      introspection: true,
    });

    try {
      await server.start();
      server.applyMiddleware({
        app: app as any,
        path: "/graphql",
        cors: false, // Use express cors middleware instead of Apollo's
      });
      console.log("Apollo middleware applied successfully");
    } catch (apolloError) {
      console.error("Error starting Apollo Server:", apolloError);
      throw apolloError;
    }

    // Error handling middleware (should be last)
    app.use(errorHandler);

    // 404 handler
    app.use("*", (req, res) => {
      res.status(404).json({
        success: false,
        error: {
          message: "Route not found",
          code: "NOT_FOUND",
        },
      });
    });

    // Start server
    const httpServer = app.listen(config.port, () => {
      logger.info(`🚀 Server ready at http://localhost:${config.port}`);
      logger.info(
        `🚀 GraphQL endpoint: http://localhost:${config.port}${server.graphqlPath}`
      );
      logger.info(`🌍 Environment: ${config.nodeEnv}`);
    });

    // Graceful shutdown
    process.on("SIGTERM", async () => {
      logger.info("SIGTERM received, shutting down gracefully");
      await databaseConnection.disconnect();
      httpServer.close(() => {
        process.exit(0);
      });
    });

    process.on("SIGINT", async () => {
      logger.info("SIGINT received, shutting down gracefully");
      await databaseConnection.disconnect();
      httpServer.close(() => {
        process.exit(0);
      });
    });
  } catch (error) {
    console.error("Server startup error:", error);
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
}

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  logger.error("Unhandled Rejection at:", promise, "reason:", reason);
  process.exit(1);
});

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  logger.error("Uncaught Exception:", error);
  process.exit(1);
});

startServer().catch((error) => {
  logger.error("Error starting server:", error);
  process.exit(1);
});

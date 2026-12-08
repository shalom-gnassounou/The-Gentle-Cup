import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectMongoDB from "./config/mogodatabase.js";
import { connectMySQL } from "./config/database.js";
import { drinksRouter } from "./routes/drinksroutes.js";
import { categoriesRouter } from "./routes/categoriesroute.js";
import { usersRouter } from "./routes/usersroute.js";
import { favoritesRouter } from "./routes/favoritesroute.js";

dotenv.config(); 
const startServer = async () => {
  try {
    await connectMySQL();
    await connectMongoDB();
    const app = express();

    // Les hébergeurs fournissent PORT ; SERVER_PORT reste utilisable en local
    const serverPort = process.env.PORT ?? process.env.SERVER_PORT ?? 3000;

    // URL(s) du front autorisée(s), séparées par une virgule
    const allowedOrigins = (process.env.FRONT_URL ?? "http://localhost:4200")
      .split(",")
      .map((url) => url.trim().replace(/\/$/, ""));

    app.use(
      cors({
        origin: allowedOrigins,
        optionsSuccessStatus: 200,
        credentials: true,
      })
    );
app.use(express.json());
app.get("/", (req, res) => {
  res.send("The Gentle Cup is now working!");
});
app.use("/api/favorites", favoritesRouter);
app.use("/drinks", drinksRouter);
app.use("/drinks/:id", drinksRouter);
app.use("/categories", categoriesRouter);
app.use("/users", usersRouter);
app.use("/api", usersRouter);


app.listen(serverPort, () => {
  console.log("Serveur en écoute");
});
  } catch (error) {
    console.error("Erreur lors du démarrage du serveur :", error);
    process.exit(1);
  }
};

startServer();
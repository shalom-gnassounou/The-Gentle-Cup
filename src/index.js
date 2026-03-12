import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectMongoDB from "./config/mogodatabase.js";
import { drinksRouter } from "./routes/drinksroutes.js";
import { categoriesRouter } from "./routes/categoriesroute.js";
import { usersRouter } from "./routes/usersroute.js";
import { favoritesRouter } from "./routes/favoritesroute.js";

  
connectMongoDB();

dotenv.config();

const app = express();

const serverPort = process.env.SERVER_PORT ?? 3000;
app.use(
  cors({
    origin: "http://localhost:4200",
    optionsSuccessStatus: 200,
    credentials: true,
  })
);
app.use(express.json());
app.get("/", (req, res) => {
  res.send("The Gentle Cup is now working!");
});
app.use("/drinks", drinksRouter);
app.use("/drinks/:id", drinksRouter);
app.use("/categories", categoriesRouter);
app.use("/users", usersRouter);
app.use("/favorites", favoritesRouter);
app.use("/api", usersRouter);
app.use("/api/favorites", favoritesRouter);

app.listen(serverPort, () => {
  console.log("Serveur en écoute");
});

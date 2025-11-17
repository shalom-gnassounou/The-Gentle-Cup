import express from "express"
import dotenv from "dotenv";
import cors from "cors";
import { drinksRouter}  from "./routes/drinksroutes.js"
dotenv.config();

const app = express();

const serverPort = process.env.SERVER_PORT ?? 3000;
app.use(cors());
app.use(express.json());
app.get('/',(req,res)=> {
    res.send('The Gentle Cup is working woowoo')
});
app.use('/drinks',drinksRouter)

app.listen(serverPort, () => {
  console.log("Serveur en écoute");
});
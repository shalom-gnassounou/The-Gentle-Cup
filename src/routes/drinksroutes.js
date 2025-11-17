import express from 'express';
import  database from '../config/database.js'
export const drinksRouter = express.Router();

drinksRouter.get('/',async (req,res)=> {

   database
    .query("SELECT * FROM drinks")
    .then(([drinks]) => {
      res.json(drinks);
    })
    .catch((error) => {
      // serait bien de l'enregistrer dans un fichier de log
      console.error(error);
      res.status(500).send({ message: "Server error" });
    });

});

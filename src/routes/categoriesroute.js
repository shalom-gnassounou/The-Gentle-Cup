import express from 'express';
import  database from '../config/database.js'
export const categoriesRouter = express.Router();

categoriesRouter.get('/',async (req,res)=> {
    database.query("SELECT name FROM categories ORDER BY name ASC")
    .then(([categories]) => {
      res.json(categories);
    })
    .catch((error) => {
      console.error(error);
      res.status(500).send({ message: "Server error" });
    });
});
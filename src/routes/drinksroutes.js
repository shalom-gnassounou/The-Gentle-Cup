import express from 'express';
import  database from '../config/database.js'
export const drinksRouter = express.Router();
// Route to get all drinks, with optional category filtering
drinksRouter.get('/',async (req,res)=> {
const { category } = req.query;
let sql = "SELECT d.* FROM drinks d";//alias pour drinks
  const params = [];

  if (category) {
    sql += " JOIN categories c ON d.category_id = c.id WHERE c.name = ?";//jointure pour filtrer par catégorie
    params.push(category);
  }

  database
    .query(sql, params)
    .then(([drinks]) => {
      res.json(drinks);
    })
    .catch((error) => {
      console.error(error);
      res.status(500).send({ message: "Server error" });
    });

});
// Route to get a drink by ID
 drinksRouter.get('/:id',async (req,res)=> {
     const { id } = req.params; 
    database.query("SELECT * FROM drinks WHERE id=?", [id])
    .then(([drinks]) => {
      if (drinks.length === 0) {
        res.status(404).send({ message: "Not found" });
      } else {
        res.json(drinks[0]);
      }
    })
    .catch((error) => {
      console.error(error);
      res.status(500).send({ message: "Server error" });
    });
 });



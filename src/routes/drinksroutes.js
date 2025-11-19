import express from 'express';
import  database from '../config/database.js'
export const drinksRouter = express.Router();
// Route to get all drinks, with optional category filtering
drinksRouter.get('/', async (req, res) => {
  const { category, subcat } = req.query;
  
  // ← Ajoute c.name as category dans le SELECT
  let sql = "SELECT d.*, c.name as category FROM drinks d JOIN categories c ON d.category_id = c.id";// JOIN pour obtenir le nom de la catégorie
  const params = [];

  // Commence avec WHERE au lieu de rajouter WHERE après JOIN
  let whereAdded = false;

  if (category) {
    sql += " WHERE c.name = ?";
    params.push(category);
    whereAdded = true;
  }

  if (subcat) {
    sql += whereAdded ? ' AND d.subcat = ?' : ' WHERE d.subcat = ?';
    params.push(subcat);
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



import express from "express";
import database from "../config/database.js";
export const drinksRouter = express.Router();
import verifyToken from "../middleware/auth.js";
// Route to get all drinks, with optional category filtering
drinksRouter.get("/", async (req, res) => {
  const { category, subcat } = req.query;

  // ← Ajoute c.name as category dans le SELECT
  let sql =
    "SELECT d.*, c.name as category FROM drinks d JOIN categories c ON d.category_id = c.id"; // JOIN pour obtenir le nom de la catégorie
  const params = [];

  // Commence avec WHERE au lieu de rajouter WHERE après JOIN
  let whereAdded = false;

  if (category) {
    sql += " WHERE c.name = ?";
    params.push(category);
    whereAdded = true;
  }

  if (subcat) {
    sql += whereAdded ? " AND d.subcat = ?" : " WHERE d.subcat = ?";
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
//Route to get the user's own drinks (authentication required)
drinksRouter.get('/my-drinks', verifyToken, async (req, res) => {
  const userId = req.user.id; // L'utilisateur connecté
  
  try {
    const [drinks] = await database.query(
      "SELECT * FROM drinks WHERE user_id = ?",
      [userId]
    );
    
    res.status(200).send(drinks);
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Server error" });
  }
});
// Route to get a drink by ID
drinksRouter.get("/:id", async (req, res) => {
  const { id } = req.params;
  database
    .query("SELECT * FROM drinks WHERE id=?", [id])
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
//Route pour créer une boisson (authentification requise)
drinksRouter.post("/", verifyToken, async (req, res) => {
  const {
    name,
    description,
    image_url,
    difficulty,
    ingredients,
    recipe,
    category_id,
    subcat,
  } = req.body;

  const userId = req.user.id;

  try {
    const [result] = await database.query(
      "INSERT INTO drinks (name, description, image_url, difficulty, ingredients, recipe, category_id, subcat, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        name,
        description,
        image_url,
        difficulty,
        ingredients,
        recipe,
        category_id,
        subcat,
        userId,
      ],
    );

    res.status(201).send({
      message: "Drink created successfully",
      id: result.insertId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Server error" });
  }
});
// Route pour mettre à jour une boisson (authentification requise)
drinksRouter.put("/:id", verifyToken, async (req, res) => {
  const drinkId = req.params.id;
  const userId = req.user.id;
  const {
    name,
    description,
    image_url,
    difficulty,
    ingredients,
    recipe,
    category_id,
    subcat,
  } = req.body;

  try {
    const [drinks] = await database.query(
      "SELECT * FROM drinks WHERE id = ? AND user_id = ?",
      [drinkId, userId],
    );

    if (drinks.length === 0) {
      return res.status(403).send({
        message: "You don't have permission to modify this drink",
      });
    }

    await database.query(
      "UPDATE drinks SET name = ?, description = ?, image_url = ?, difficulty = ?, ingredients = ?, recipe = ?, category_id = ?, subcat = ? WHERE id = ?",
      [
        name,
        description,
        image_url,
        difficulty,
        ingredients,
        recipe,
        category_id,
        subcat,
        drinkId,
      ],
    );

    res.status(200).send({ message: "Drink updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Server error" });
  }
});
// Route pour supprimer une boisson (authentification requise)
drinksRouter.delete('/:id', verifyToken, async (req, res) => {
  const drinkId = req.params.id;
  const userId = req.user.id; // L'utilisateur connecté
  
  try {
    // 1. Vérifier que la drink existe ET qu'elle appartient à cet utilisateur
    const [drinks] = await database.query(
      "SELECT * FROM drinks WHERE id = ? AND user_id = ?",
      [drinkId, userId]
    );
    
    // 2. Si pas de résultat = soit n'existe pas, soit pas la sienne
    if (drinks.length === 0) {
      return res.status(403).send({ 
        message: "You don't have permission to delete this drink" 
      });
    }
    
    // 3. OK, c'est bien sa drink, on peut supprimer
    await database.query("DELETE FROM drinks WHERE id = ?", [drinkId]);
    
    res.status(200).send({ message: "Drink deleted successfully" });
    
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Server error" });
  }
});
  

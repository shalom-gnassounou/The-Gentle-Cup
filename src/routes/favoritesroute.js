import express from 'express';
import  database from '../config/database.js'
export const favoritesRouter = express.Router();
// Route to get all favorite drinks for a user
favoritesRouter.get('/:userId', async (req, res) => {
    const { userId } = req.params;
    const sql = `
        SELECT d.* FROM drinks d
        JOIN favorites f ON d.id = f.drink_id
        WHERE f.user_id = ? 
    `;
    database.query(sql, [userId])
    .then(([drinks]) => { 
        res.json(drinks);
    })
    .catch((error) => {
        console.error(error);
        res.status(500).send({ message: "Server error" });
    }
);
});
// Route to add a drink to user's favorites
favoritesRouter.post('/:userId/:drinkId', async (req, res) => {
    const { userId, drinkId } = req.params;
    const sql = "INSERT INTO favorites (user_id, drink_id) VALUES (?, ?)";
    database.query(sql, [userId, drinkId])
    .then(() => {
        res.status(201).send({ message: "Favorite added" });
    })
    .catch((error) => {
        console.error(error);
        res.status(500).send({ message: "Server error" });
    });
});
// Route to remove a drink from user's favorites
favoritesRouter.delete('/:userId/:drinkId', async (req, res) => {
    const { userId, drinkId } = req.params;
    const sql = "DELETE FROM favorites WHERE user_id = ? AND drink_id = ?";
    database.query(sql, [userId, drinkId])
    .then(() => {
        res.send({ message: "Favorite removed" });
    })
    .catch((error) => {
        console.error(error);
        res.status(500).send({ message: "Server error" });
    });
}); 

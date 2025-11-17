import express from "express";
import database from "../config/database.js";
export const usersRouter = express.Router();
// Route to get all users
usersRouter.get("/", async (req, res) => {
  database.query("SELECT * FROM users")
    .then(([users]) => {
      res.json(users);
    })
    .catch((error) => {
      console.error(error);
      res.status(500).send({ message: "Server error" });
    });
});
// Route to get a user by ID
usersRouter.get("/:id", async (req, res) => {
    const { id } = req.params;
    database.query("SELECT * FROM users WHERE id=?", [id])
    .then(([users]) => {
        if (users.length === 0) {
            res.status(404).send({ message: "Not found" });
        } else {
            res.json(users[0]);
        }
    })
    .catch((error) => {
        console.error(error); 
        res.status(500).send({ message: "Server error" });
    });
});

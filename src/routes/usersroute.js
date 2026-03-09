import express from "express";
import database from "../config/database.js";
export const usersRouter = express.Router();
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';

// Route to get all users
usersRouter.get("/", async (req, res) => {
  database
    .query("SELECT * FROM users")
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
  database
    .query("SELECT * FROM users WHERE id=?", [id])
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
// Route d'inscription
usersRouter.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Vérifier si l'email existe déjà
    const [users] = await database.query("SELECT * FROM users WHERE email=?", [
      email,
    ]);

    if (users.length > 0) {
      return res.status(400).send({ message: "Email already exists" });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insérer l'utilisateur
    await database.query("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [
      name,
      email,
      hashedPassword,
    ]);

    res.status(201).send({ message: "User registered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Server error" });
  }
});
// Route de connexion
usersRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    // Vérifier si l'utilisateur existe
    const [users] = await database.query("SELECT * FROM users WHERE email=?", [
      email,
    ]);
    if (users.length === 0) {
      return res.status(400).send({ message: "Invalid email or password" });
    }
    const user = users[0];
    // Vérifier le mot de passe
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).send({ message: "Invalid email or password" });
    }
    // Générer un token JWT
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.status(200).send({ message: "Login successful", token });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Server error" });
  }
});

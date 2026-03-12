import express from 'express';
import Favorite from '../models/Favorite.js';
import verifyToken from '../middleware/auth.js';
export const favoritesRouter = express.Router();


// Ajouter un favori
favoritesRouter.post('/', verifyToken, async (req, res) => {
  const userId = req.user.id;
  const { drinkId } = req.body;

 

  try {
    const favorite = new Favorite({ userId, drinkId });
    await favorite.save();
    res.status(201).send({ message: 'Favori ajouté' });
  } catch (error) {
    if (error.code === 11000) {
      // Doublon (déjà en favori)
      return res.status(400).send({ message: 'Déjà dans vos favoris' });
    }
    console.error(error);
    res.status(500).send({ message: 'Erreur serveur' });
  }
});

// Récupérer les favoris de l'utilisateur
favoritesRouter.get('/', verifyToken, async (req, res) => {
  const userId = req.user.id;

  try {
    const favorites = await Favorite.find({ userId });
    res.status(200).send(favorites);
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: 'Erreur serveur' });
  }
});

// Supprimer un favori
favoritesRouter.delete('/:drinkId', verifyToken, async (req, res) => {
  const userId = req.user.id;
  const drinkId = req.params.drinkId;

  try {
    await Favorite.deleteOne({ userId, drinkId });
    res.status(200).send({ message: 'Favori supprimé' });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: 'Erreur serveur' });
  }
});


import mongoose from 'mongoose';

const favoriteSchema = new mongoose.Schema({
  userId: {
    type: Number,
    required: true
  },
  drinkId: {
    type: Number,
    required: true
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
});

// Index pour éviter les doublons (un user ne peut favoriser la même recette 2 fois)
favoriteSchema.index({ userId: 1, drinkId: 1 }, { unique: true });

const Favorite = mongoose.model('Favorite', favoriteSchema);
export default Favorite;

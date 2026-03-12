import mongoose from 'mongoose';

const connectMongoDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/gentlecup');
    console.log(' MongoDB connecté');
  } catch (error) {
    console.error(' Erreur connexion MongoDB:', error);
  }
};

export default connectMongoDB;
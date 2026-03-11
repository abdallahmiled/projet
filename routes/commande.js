const express = require('express');
const Commande = require('../models/commande');
const Restaurant = require('../models/restaurant');
const Food = require('../models/food');

const router = express.Router();

// POST new commande
router.post('/', async (req, res) => {
  try {
    const { user, restaurant, items } = req.body;

    if (!restaurant || !items || items.length === 0) {
      return res.status(400).json({ message: 'Champs manquants: restaurant et items requis' });
    }

    // التحقق من وجود المطعم
    const restaurantExists = await Restaurant.findById(restaurant);
    if (!restaurantExists) {
      return res.status(404).json({ message: 'The restaurant does not exist' });
    }

    // حساب totalPrice والتحقق من items
    let totalPrice = 0;
    const itemsWithPrices = [];

    for (const item of items) {
      if (!item.food || !item.quantity) {
        return res.status(400).json({ message: 'Chaque item doit avoir food et quantity' });
      }

      const food = await Food.findById(item.food);
      if (!food) {
        return res.status(404).json({ message: ' the food ${item.food} does not exist' });
      }

      if (!food.isAvailable) {
        return res.status(400).json({ message: `this food ${food.name} does not exist` });
      }

      const itemPrice = item.price || food.price; // استعمل السعر المبعوث أو سعر الأكلة
      const itemTotal = itemPrice * item.quantity;
      totalPrice += itemTotal;

      itemsWithPrices.push({
        food: item.food,
        quantity: item.quantity,
        price: itemPrice,
      });
    }

    const commande = await Commande.create({
      user: user || null, // optional - يمكن يكون null
      restaurant,
      items: itemsWithPrices,
      totalPrice,
      status: 'pending',
    });

    // Populate للعودة
    const commandePopulated = await Commande.findById(commande._id)
      .populate('restaurant', 'name address phone')
      .populate('items.food', 'name price');

    return res.status(201).json(commandePopulated);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// GET all commandes
router.get('/', async (req, res) => {
  try {
    const { user, restaurant, status } = req.query;
    const filter = {};

    if (user) filter.user = user;
    if (restaurant) filter.restaurant = restaurant;
    if (status) filter.status = status;

    const commandes = await Commande.find(filter)
      .populate('user', 'name email')
      .populate('restaurant', 'name address phone')
      .populate('items.food', 'name price')
      .sort({ createdAt: -1 });

    return res.json(commandes);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// GET new commande
router.get('/:id', async (req, res) => {
  try {
    const commande = await Commande.findById(req.params.id)
      .populate('user', 'name email')
      .populate('restaurant', 'name address phone location')
      .populate('items.food', 'name price description');

    if (!commande) {
      return res.status(404).json({ message: 'this commande does not exist' });
    }

    return res.json(commande);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// update commande
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;

    if (!status || !['pending', 'confirmed', 'preparing', 'delivered', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Status invalide' });
    }

    const commande = await Commande.findById(req.params.id);
    if (!commande) {
      return res.status(404).json({ message: 'this commande does not exist' });
    }

    commande.status = status;
    await commande.save();

    return res.json(commande);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// DELETE commande
router.delete('/:id', async (req, res) => {
  try {
    const commande = await Commande.findByIdAndDelete(req.params.id);

    if (!commande) {
      return res.status(404).json({ message: 'this commande does not exist' });
    }

    return res.json({ message: 'commande is deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;
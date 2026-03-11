const express = require('express');
const Food = require('../models/food');
const Restaurant = require('../models/restaurant');

const router = express.Router();

// GET all foods
router.get('/', async (req, res) => {
  try {
    const { restaurant, category, isAvailable } = req.query;
    const filter = {};

    if (restaurant) filter.restaurant = restaurant;
    if (category) filter.category = category;
    if (isAvailable !== undefined) filter.isAvailable = isAvailable === 'true';

    const foods = await Food.find(filter)
      .populate('restaurant', 'name address city')
      .sort({ createdAt: -1 });

    return res.json(foods);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// GET food
router.get('/:id', async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate(
      'restaurant',
      'name address city phone'
    );

    if (!food) {
      return res.status(404).json({ message: 'The food is not available.' });
    }

    return res.json(food);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// GET menu restaurant
router.get('/restaurant/:restaurantId', async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    if (!restaurant) {
      return res.status(404).json({ message: 'The restaurant is not available' });
    }

    const menu = await Food.find({ restaurant: req.params.restaurantId })
      .sort({ category: 1, name: 1 });

    return res.json({
      restaurant: {
        id: restaurant._id,
        name: restaurant.name,
        address: restaurant.address,
      },
      menu,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// POST new food
router.post('/', async (req, res) => {
  try {
    const { name, description, price, category, restaurant, isAvailable } =
      req.body;

    if (!name || !price || !restaurant) {
      return res.status(400).json({ message: 'Champs manquants' });
    }

    const restaurantExists = await Restaurant.findById(restaurant);
    if (!restaurantExists) {
      return res.status(404).json({ message: 'The restaurant is not available' });
    }

    const food = await Food.create({
      name,
      description: description || '',
      price,
      category: category || 'autre',
      restaurant,
      isAvailable: isAvailable !== undefined ? isAvailable : true,
    });

    return res.status(201).json(food);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// PUT food
router.put('/:id', async (req, res) => {
  try {
    const { name, description, price, category, isAvailable } = req.body;

    const food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ message: 'The food is not available.' });
    }

    if (name) food.name = name;
    if (description !== undefined) food.description = description;
    if (price !== undefined) food.price = price;
    if (category) food.category = category;
    if (isAvailable !== undefined) food.isAvailable = isAvailable;

    await food.save();

    return res.json(food);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});
//DELETE food
router.delete('/:id', async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({ message: 'The food is deleted' });
    }

    return res.json({ message: 'food is deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;
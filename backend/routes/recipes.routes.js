const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { verifyFirebaseToken } = require('../middleware/auth.middleware');
const FormulationRecipe = require('../models/FormulationRecipe');

/**
 * @route   GET /api/recipes
 * @desc    Public route returning public formulation recipes (supports ?feedstock= filter)
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(200).json({
        success: true,
        count: 0,
        recipes: [],
        database: 'disconnected'
      });
    }

    const filter = { isPublic: true };
    if (req.query.feedstock) {
      filter.feedstockOrigin = new RegExp(String(req.query.feedstock).trim(), 'i');
    }

    const recipes = await FormulationRecipe.find(filter)
      .populate('author', 'fullName')
      .sort({ createdAt: -1 })
      .limit(50);

    return res.status(200).json({
      success: true,
      count: recipes.length,
      recipes
    });
  } catch (err) {
    console.error('❌ [Recipes] GET / failed:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve public recipes.',
      error: err.message
    });
  }
});

/**
 * @route   GET /api/recipes/mine
 * @desc    Return all recipes authored by the authenticated user, sorted newest first
 * @access  Protected (verifyFirebaseToken)
 */
router.get('/mine', verifyFirebaseToken, async (req, res) => {
  try {
    const recipes = await FormulationRecipe.find({ author: req.dbUser._id })
      .populate('author', 'fullName')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: recipes.length,
      recipes
    });
  } catch (err) {
    console.error('❌ [Recipes] GET /mine failed:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch user recipes.',
      error: err.message
    });
  }
});

/**
 * @route   POST /api/recipes
 * @desc    Validate input, attach author: req.dbUser._id, and save a new FormulationRecipe
 * @access  Protected (verifyFirebaseToken)
 */
router.post('/', verifyFirebaseToken, async (req, res) => {
  try {
    const { title, feedstockOrigin, ratios, fcoCompliant, isPublic } = req.body || {};

    if (!title || !feedstockOrigin || !ratios) {
      return res.status(400).json({
        success: false,
        message: 'title, feedstockOrigin, and ratios are required.'
      });
    }

    const recipe = new FormulationRecipe({
      author: req.dbUser._id,
      title: String(title).trim(),
      feedstockOrigin: String(feedstockOrigin).trim(),
      ratios: {
        biochar: Number(ratios.biochar),
        microbes: Number(ratios.microbes),
        minerals: Number(ratios.minerals)
      },
      fcoCompliant: Boolean(fcoCompliant),
      isPublic: isPublic !== undefined ? Boolean(isPublic) : true
    });

    const savedRecipe = await recipe.save();
    await savedRecipe.populate('author', 'fullName');

    return res.status(201).json({
      success: true,
      recipe: savedRecipe
    });
  } catch (err) {
    console.error('❌ [Recipes] POST / failed:', err.message);
    return res.status(400).json({
      success: false,
      message: 'Failed to save formulation recipe.',
      error: err.message
    });
  }
});

/**
 * @route   DELETE /api/recipes/:id
 * @desc    Delete a recipe only if recipe.author matches req.dbUser._id
 * @access  Protected (verifyFirebaseToken)
 */
router.delete('/:id', verifyFirebaseToken, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid recipe ID format.'
      });
    }

    const recipe = await FormulationRecipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found.'
      });
    }

    if (!recipe.author || recipe.author.toString() !== req.dbUser._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You do not have permission to delete this recipe.'
      });
    }

    await recipe.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Recipe deleted successfully.',
      id: req.params.id
    });
  } catch (err) {
    console.error('❌ [Recipes] DELETE /:id failed:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete formulation recipe.',
      error: err.message
    });
  }
});

module.exports = router;

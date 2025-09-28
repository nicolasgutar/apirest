const express = require('express');
const router = express.Router();
const {
  getAllReviews,
  getReviewById,
  createReview,
  deleteReview,
  getReviewsByUser
} = require('./controllers/reviewController');
const { validateCreateReview } = require('./middleware/validation');

// @route   GET /api/reviews
// @desc    Get all reviews
// @access  Public
router.get('/', getAllReviews);

// @route   GET /api/reviews/user/:email
// @desc    Get reviews by user email
// @access  Public
router.get('/user/:email', getReviewsByUser);

// @route   GET /api/reviews/:id
// @desc    Get single review by ID
// @access  Public
router.get('/:id', getReviewById);

// @route   POST /api/reviews
// @desc    Create new review
// @access  Public
router.post('/', validateCreateReview, createReview);

// @route   DELETE /api/reviews/:id
// @desc    Delete review
// @access  Public
router.delete('/:id', deleteReview);

module.exports = router;

const { body } = require('express-validator');

// Validation rules for creating a review
const validateCreateReview = [
  body('user_email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),

  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be an integer between 1 and 5'),

  body('text_review')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Review text must be between 1 and 1000 characters'),

  body('img_attachments')
    .optional({ nullable: true })
    .isArray()
    .withMessage('Image attachments must be an array'),

  body('img_attachments.*')
    .if(body('img_attachments').exists())
    .isURL()
    .withMessage('Each image attachment must be a valid URL')
];

module.exports = {
  validateCreateReview
};

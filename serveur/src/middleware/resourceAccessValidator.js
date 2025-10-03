const { body, validationResult } = require("express-validator");

const resourceAccessValidator = [
  body("user_id")
    .notEmpty()
    .isInt({ min: 1 })
    .withMessage(
      "L'ID de l'utilisateur est obligatoire et doit être un entier positif",
    ),

  body("access_type")
    .notEmpty()
    .isIn(["view", "edit", "admin"])
    .withMessage(
      "Le type d'accès est obligatoire et doit être 'view', 'edit' ou 'admin'",
    ),

  body("expires_at")
    .optional()
    .isISO8601()
    .toDate()
    .withMessage(
      "La date d'expiration doit être une date valide au format ISO 8601",
    ),

  body("granted_by_id")
    .notEmpty()
    .isInt({ min: 1 })
    .withMessage(
      "L'ID de l'utilisateur qui accorde l'accès est obligatoire et doit être un entier positif",
    ),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

module.exports = resourceAccessValidator;

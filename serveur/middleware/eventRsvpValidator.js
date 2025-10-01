const { body, validationResult } = require("express-validator");

const eventRsvpValidator = [
  body("status")
    .trim()
    .notEmpty()
    .withMessage("Le statut est obligatoire")
    .isIn(["attending", "maybe", "declined"])
    .withMessage("Le statut doit être 'attending', 'maybe' ou 'declined'"),

  body("notes")
    .optional()
    .isString()
    .withMessage("Les notes doivent être une chaîne de caractères"),

  body("user_id")
    .if((value, { req }) => req.method === "POST")
    .notEmpty()
    .withMessage("L'ID de l'utilisateur est obligatoire")
    .isInt({ min: 1 })
    .withMessage("L'ID de l'utilisateur doit être un entier positif"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

module.exports = eventRsvpValidator;

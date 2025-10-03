const { body, validationResult } = require("express-validator");

const eventValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Le titre est obligatoire")
    .isString()
    .withMessage("Le titre doit être une chaîne de caractères"),

  body("description")
    .optional()
    .isString()
    .withMessage("La description doit être une chaîne de caractères"),

  body("start_date")
    .notEmpty()
    .withMessage("La date de début est obligatoire")
    .isISO8601()
    .toDate()
    .withMessage("La date de début doit être au format ISO 8601"),

  body("end_date")
    .notEmpty()
    .withMessage("La date de fin est obligatoire")
    .isISO8601()
    .toDate()
    .withMessage("La date de fin doit être au format ISO 8601")
    .custom((value, { req }) => {
      if (new Date(value) < new Date(req.body.start_date)) {
        throw new Error("La date de fin doit être après la date de début");
      }
      return true;
    }),

  body("location")
    .optional()
    .isString()
    .withMessage("L'emplacement doit être une chaîne de caractères"),

  body("location_type")
    .optional()
    .isIn(["PHYSICAL", "ONLINE", "HYBRID"])
    .withMessage("Type d'emplacement invalide"),

  body("max_participants")
    .optional()
    .isInt({ min: 1 })
    .withMessage(
      "Le nombre maximum de participants doit être un entier positif",
    ),

  body("status")
    .notEmpty()
    .isIn(["UPCOMING", "ONGOING", "COMPLETED", "CANCELLED"])
    .withMessage("Statut de l'événement invalide"),

  body("creator_id")
    .notEmpty()
    .isInt({ min: 1 })
    .withMessage("L'ID du créateur doit être un entier positif"),

  body("group_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("L'ID du groupe doit être un entier positif"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

module.exports = eventValidator;

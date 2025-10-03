const { body, validationResult } = require("express-validator");

const resourceValidator = [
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

  body("resource_type")
    .notEmpty()
    .withMessage("Le type de ressource est obligatoire")
    .isIn(["PDF", "IMAGE", "VIDEO", "DOCUMENT", "FOLDER"])
    .withMessage("Type de ressource invalide"),

  body("path")
    .notEmpty()
    .withMessage("Le chemin de la ressource est obligatoire")
    .isString()
    .withMessage("Le chemin doit être une chaîne de caractères"),

  body("mime_type")
    .notEmpty()
    .withMessage("Le type MIME est obligatoire")
    .isString()
    .withMessage("Le type MIME doit être une chaîne de caractères"),

  body("size")
    .notEmpty()
    .isInt({ min: 1 })
    .withMessage("La taille doit être un entier positif"),

  body("is_public")
    .notEmpty()
    .isBoolean()
    .withMessage(
      "La visibilité (is_public) est obligatoire et doit être un booléen",
    ),

  body("creator_id")
    .notEmpty()
    .isInt({ min: 1 })
    .withMessage("L'ID du créateur doit être un entier positif"),

  body("parent_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("L'ID du parent doit être un entier positif"),

  body("metadata")
    .optional()
    .isObject()
    .withMessage("Les métadonnées doivent être un objet JSON valide"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

module.exports = resourceValidator;

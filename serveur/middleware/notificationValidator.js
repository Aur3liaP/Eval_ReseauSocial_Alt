const { body, validationResult } = require("express-validator");
const Notifications = require("../models/notificationRepository");

const notificationValidator = [
  body("type")
    .trim()
    .notEmpty()
    .withMessage("Le type de notification est obligatoire")
    .isIn([
      "message",
      "friend_request",
      "event_invite",
      "group_invite",
      "comment",
      "like",
      "share",
      "mention",
      "system",
    ])
    .withMessage("Type de notification invalide"),

  body("title")
    .trim()
    .notEmpty()
    .withMessage("Le titre est obligatoire")
    .isString()
    .withMessage("Le titre doit être une chaîne de caractères"),

  body("content")
    .trim()
    .notEmpty()
    .withMessage("Le contenu est obligatoire")
    .isString()
    .withMessage("Le contenu doit être une chaîne de caractères"),

  body("priority")
    .optional()
    .isIn(["low", "medium", "high"])
    .withMessage("Priorité invalide"),

  body("recipient_id")
    .notEmpty()
    .withMessage("L'utilisateur destinataire est obligatoire")
    .isInt({ min: 1 })
    .withMessage("L'ID destinataire doit être un entier positif"),

  body("sender_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("L'ID de l'expéditeur doit être un entier positif"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

module.exports = notificationValidator;

const express = require("express");
const cors = require("cors")
const app = express();
const seed = require('./seed.js');
app.use(express.json());
require("dotenv").config();
// const { swaggerUi, specs } = require('./config/swaggerConfig.js');
app.use(cors())

// ROUTES 

const notificationRouter = require("./router/notificationRouter.js");

app.use(notificationRouter);


// SWAGGER ?
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));


// Lancement serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use((req, res) => {
  res.status(404).json({ message: "Route non définit" })
})

seed().catch(err => console.error('Erreur seed SQL :', err));
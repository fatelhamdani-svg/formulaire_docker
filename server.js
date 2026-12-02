const express = require("express");
const path = require("path");

const app = express();
const port = 3000;
const contacts = [];

app.use(express.urlencoded({ extended: true }));   // lire les données du formulaire
app.use(express.static(path.join(__dirname, "public")));

// Le formulaire envoie ses données ici
app.post("/contacts", (req, res) => {
  const { nom, email, message } = req.body;

  if (!nom || !email) {
    return res.status(400).send("Nom et email obligatoires");
  }

  contacts.push({ nom, email, message: message || "" });
  console.log("Nouveau message reçu :", { nom, email, message });

  res.redirect("/");   // retour au formulaire
});

// Les données en JSON (lisible, avec indentation)
app.get("/contacts.json", (req, res) => {
  res.type("application/json").send(JSON.stringify(contacts, null, 2));
});

app.listen(port, "0.0.0.0", () => console.log(`Serveur lancé sur le port ${port}`));
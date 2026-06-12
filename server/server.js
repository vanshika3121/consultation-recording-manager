const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const FILE = "./data/consultations.json";

app.get("/consultations", (req, res) => {
  const data = JSON.parse(
    fs.readFileSync(FILE, "utf8")
  );

  res.json(data);
});

app.post("/consultations", (req, res) => {
  const data = JSON.parse(
    fs.readFileSync(FILE, "utf8")
  );

  const newConsultation = {
    id: Date.now(),
    ...req.body,
  };

  data.push(newConsultation);

  fs.writeFileSync(
    FILE,
    JSON.stringify(data, null, 2)
  );

  res.json(newConsultation);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
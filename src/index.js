const express = require("express");
const prisma = require("./prisma");
const personRoutes = require("./routes/persons.routes");

const PORT = 3000;
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ succes: true });
});

// Players
app.use("/api/persons", personRoutes);

app.listen(PORT, () => {
  console.log(`server running on ${PORT}`);
});

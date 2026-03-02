const express = require("express");
const router = express.Router();

const { getAllPersons } = require("../controllers/persons.controllers");
router.get("/", getAllPersons);

module.exports = router;

// src/modules/talent/talent.controller.js
const prisma = require("../../config/db");

async function getTalents(req, res, next) {
  try {
    const talents = await prisma.talent.findMany();
    res.json(talents);
  } catch (err) {
    next(err);
  }
}

module.exports = { getTalents };

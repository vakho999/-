const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function getUsers(req, res, next) {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (err) {
    next(err);
  }
}

module.exports = { getUsers };

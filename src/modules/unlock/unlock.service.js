import prisma from "../../config/db.js";

export function listUnlocks() {
  return prisma.unlock.findMany({ include: { talent: true, employer: true } });
}

export function getUnlockById(id) {
  return prisma.unlock.findUnique({ where: { id }, include: { talent: true, employer: true } });
}

export function createUnlock(data) {
  // expects: { talentId, employerId, price }
  return prisma.unlock.create({ data });
}

export function deleteUnlock(id) {
  return prisma.unlock.delete({ where: { id } });
}

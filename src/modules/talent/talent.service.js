import prisma from "../../config/db.js";

export function getAllTalents() {
  return prisma.talent.findMany({ include: { user: true, tasks: true } });
}

export function getTalentById(id) {
  return prisma.talent.findUnique({ where: { id }, include: { user: true, tasks: true } });
}

export function createTalent(data) {
  return prisma.talent.create({ data });
}

export function updateTalent(id, data) {
  return prisma.talent.update({ where: { id }, data });
}

export function deleteTalent(id) {
  return prisma.talent.delete({ where: { id } });
}

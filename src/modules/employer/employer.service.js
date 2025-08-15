import prisma from "../../config/db.js";

export function getAllEmployers() {
  return prisma.employer.findMany({ include: { user: true, tasks: true } });
}

export function getEmployerById(id) {
  return prisma.employer.findUnique({ where: { id }, include: { user: true, tasks: true } });
}

export function createEmployer(data) {
  return prisma.employer.create({ data });
}

export function updateEmployer(id, data) {
  return prisma.employer.update({ where: { id }, data });
}

export function deleteEmployer(id) {
  return prisma.employer.delete({ where: { id } });
}

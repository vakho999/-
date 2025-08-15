import prisma from "../../config/db.js";

export function listContracts() {
  return prisma.contract.findMany({ include: { talent: true, employer: true } });
}

export function getContractById(id) {
  return prisma.contract.findUnique({ where: { id }, include: { talent: true, employer: true } });
}

export function createContract(data) {
  // expects: { talentId, employerId, type, startDate, endDate? }
  return prisma.contract.create({ data });
}

export function updateContract(id, data) {
  return prisma.contract.update({ where: { id }, data });
}

export function deleteContract(id) {
  return prisma.contract.delete({ where: { id } });
}

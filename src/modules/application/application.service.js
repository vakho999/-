import prisma from "../../config/db.js";

export function listApplications() {
  return prisma.application.findMany({ include: { talent: true, job: true } });
}

export function getApplicationById(id) {
  return prisma.application.findUnique({ where: { id }, include: { talent: true, job: true } });
}

export function createApplication(data) {
  // expects: { talentId, jobId, status? }
  return prisma.application.create({ data });
}

export function updateApplication(id, data) {
  return prisma.application.update({ where: { id }, data });
}

export function deleteApplication(id) {
  return prisma.application.delete({ where: { id } });
}

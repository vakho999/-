import prisma from "../../config/db.js";

export function listJobs() {
  return prisma.job.findMany({ include: { employer: true, applications: true } });
}

export function getJobById(id) {
  return prisma.job.findUnique({ where: { id }, include: { employer: true, applications: true } });
}

export function createJob(data) {
  // expects: { employerId, title, description }
  return prisma.job.create({ data });
}

export function updateJob(id, data) {
  return prisma.job.update({ where: { id }, data });
}

export function deleteJob(id) {
  return prisma.job.delete({ where: { id } });
}

import prisma from "../../config/db.js";

export function getAllTasks() {
  return prisma.task.findMany({ include: { employer: true, talent: true } });
}

export function createTask(data) {
  return prisma.task.create({ data });
}

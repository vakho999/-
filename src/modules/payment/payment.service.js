import prisma from "../../config/db.js";

export function listPayments() {
  return prisma.payment.findMany({ include: { employer: true } });
}

export function getPaymentById(id) {
  return prisma.payment.findUnique({ where: { id }, include: { employer: true } });
}

export function createPayment(data) {
  // expects: { employerId, amount, currency?, status }
  return prisma.payment.create({ data });
}

export function updatePayment(id, data) {
  return prisma.payment.update({ where: { id }, data });
}

export function deletePayment(id) {
  return prisma.payment.delete({ where: { id } });
}

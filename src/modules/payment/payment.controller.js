import * as paymentService from "./payment.service.js";

export async function getPayments(req, res, next) {
  try {
    res.json(await paymentService.listPayments());
  } catch (err) {
    next(err);
  }
}

export async function getPayment(req, res, next) {
  try {
    res.json(await paymentService.getPaymentById(req.params.id));
  } catch (err) {
    next(err);
  }
}

export async function addPayment(req, res, next) {
  try {
    res.status(201).json(await paymentService.createPayment(req.body));
  } catch (err) {
    next(err);
  }
}

export async function editPayment(req, res, next) {
  try {
    res.json(await paymentService.updatePayment(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
}

export async function removePayment(req, res, next) {
  try {
    res.json(await paymentService.deletePayment(req.params.id));
  } catch (err) {
    next(err);
  }
}

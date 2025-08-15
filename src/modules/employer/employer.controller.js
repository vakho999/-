import * as employerService from "./employer.service.js";

export async function getEmployers(req, res, next) {
  try {
    res.json(await employerService.getAllEmployers());
  } catch (err) {
    next(err);
  }
}

export async function getEmployer(req, res, next) {
  try {
    res.json(await employerService.getEmployerById(req.params.id));
  } catch (err) {
    next(err);
  }
}

export async function addEmployer(req, res, next) {
  try {
    res.status(201).json(await employerService.createEmployer(req.body));
  } catch (err) {
    next(err);
  }
}

export async function editEmployer(req, res, next) {
  try {
    res.json(await employerService.updateEmployer(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
}

export async function removeEmployer(req, res, next) {
  try {
    res.json(await employerService.deleteEmployer(req.params.id));
  } catch (err) {
    next(err);
  }
}

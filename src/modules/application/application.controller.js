import * as applicationService from "./application.service.js";

export async function getApplications(req, res, next) {
  try {
    res.json(await applicationService.listApplications());
  } catch (err) {
    next(err);
  }
}

export async function getApplication(req, res, next) {
  try {
    res.json(await applicationService.getApplicationById(req.params.id));
  } catch (err) {
    next(err);
  }
}

export async function addApplication(req, res, next) {
  try {
    res.status(201).json(await applicationService.createApplication(req.body));
  } catch (err) {
    next(err);
  }
}

export async function editApplication(req, res, next) {
  try {
    res.json(await applicationService.updateApplication(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
}

export async function removeApplication(req, res, next) {
  try {
    res.json(await applicationService.deleteApplication(req.params.id));
  } catch (err) {
    next(err);
  }
}

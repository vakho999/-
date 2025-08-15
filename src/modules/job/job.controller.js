import * as jobService from "./job.service.js";

export async function getJobs(req, res, next) {
  try {
    res.json(await jobService.listJobs());
  } catch (err) {
    next(err);
  }
}

export async function getJob(req, res, next) {
  try {
    res.json(await jobService.getJobById(req.params.id));
  } catch (err) {
    next(err);
  }
}

export async function addJob(req, res, next) {
  try {
    res.status(201).json(await jobService.createJob(req.body));
  } catch (err) {
    next(err);
  }
}

export async function editJob(req, res, next) {
  try {
    res.json(await jobService.updateJob(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
}

export async function removeJob(req, res, next) {
  try {
    res.json(await jobService.deleteJob(req.params.id));
  } catch (err) {
    next(err);
  }
}

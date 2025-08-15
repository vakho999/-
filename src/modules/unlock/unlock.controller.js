import * as unlockService from "./unlock.service.js";

export async function getUnlocks(req, res, next) {
  try {
    res.json(await unlockService.listUnlocks());
  } catch (err) {
    next(err);
  }
}

export async function getUnlock(req, res, next) {
  try {
    res.json(await unlockService.getUnlockById(req.params.id));
  } catch (err) {
    next(err);
  }
}

export async function addUnlock(req, res, next) {
  try {
    res.status(201).json(await unlockService.createUnlock(req.body));
  } catch (err) {
    next(err);
  }
}

export async function removeUnlock(req, res, next) {
  try {
    res.json(await unlockService.deleteUnlock(req.params.id));
  } catch (err) {
    next(err);
  }
}

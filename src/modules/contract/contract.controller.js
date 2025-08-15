import * as contractService from "./contract.service.js";

export async function getContracts(req, res, next) {
  try {
    res.json(await contractService.listContracts());
  } catch (err) {
    next(err);
  }
}

export async function getContract(req, res, next) {
  try {
    res.json(await contractService.getContractById(req.params.id));
  } catch (err) {
    next(err);
  }
}

export async function addContract(req, res, next) {
  try {
    res.status(201).json(await contractService.createContract(req.body));
  } catch (err) {
    next(err);
  }
}

export async function editContract(req, res, next) {
  try {
    res.json(await contractService.updateContract(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
}

export async function removeContract(req, res, next) {
  try {
    res.json(await contractService.deleteContract(req.params.id));
  } catch (err) {
    next(err);
  }
}

import express from "express";
import { getContracts, getContract, addContract, editContract, removeContract } from "./contract.controller.js";

const router = express.Router();

router.get("/", getContracts);
router.get("/:id", getContract);
router.post("/", addContract);
router.put("/:id", editContract);
router.delete("/:id", removeContract);

export default router;

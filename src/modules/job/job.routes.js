import express from "express";
import { getJobs, getJob, addJob, editJob, removeJob } from "./job.controller.js";

const router = express.Router();

router.get("/", getJobs);
router.get("/:id", getJob);
router.post("/", addJob);
router.put("/:id", editJob);
router.delete("/:id", removeJob);

export default router;

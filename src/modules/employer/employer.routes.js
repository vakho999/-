import express from "express";
const router = express.Router();

// Example route
router.get("/", (req, res) => {
  res.json({ message: "List of employers" });
});

export default router; // <-- make sure this is here

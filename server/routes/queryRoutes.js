import express from "express";

import {
  askQuestion,
  getQueryHistory
} from "../controllers/queryController.js";

const router = express.Router();

router.post("/answer", askQuestion);

router.get("/history", getQueryHistory);

export default router;
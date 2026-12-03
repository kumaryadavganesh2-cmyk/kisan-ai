import express from "express";

import {
  getAdvisories
} from "../controllers/advisoryController.js";

const router = express.Router();

router.get("/", getAdvisories);

export default router;
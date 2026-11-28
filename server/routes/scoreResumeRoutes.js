// server/routes/scoreResumeRoutes.js
import express from "express";
import fs from "fs";
import { promisify } from "util";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse"); // ✅ works with pdf-parse@1.1.1
import axios from "axios";
import { scoreResume } from "../utils/scoreResume.js";
import Application from "../models/Application.js";
import JobSeeker from "../models/jobSeeker.js";
import { verifyFirebaseToken } from "../middleware/authMiddleware.js";

const router = express.Router();
const readFile = promisify(fs.readFile);



// POST /api/score-resume/:applicationId
router.post("/:applicationId", verifyFirebaseToken, async (req, res) => {
  try {
    const result = await scoreResume(req.params.applicationId, req.uid);

    res.json({
      message: "Resume evaluated successfully",
      score: result.score,
      matchedSkills: result.matchedSkills,
      missingSkills: result.missingSkills,
      strengths: result.strengths,
      weaknesses: result.weaknesses,
      summary: result.summary
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message
    });
  }
});



export default router;

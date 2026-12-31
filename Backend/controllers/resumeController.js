import Analysis from "../models/Analysis.js";

import { extractText } from "../services/pdfService.js";

import { analyzeResume } from "../services/aiService.js";

export const analyze = async (req, res) => {
    try {
        const {
            selfDescription,
            jobDescription
        } = req.body;

        if (!req.file) {
            return res.status(400).json({
                message: "Resume is required"
            });
        }

        if (!jobDescription) {
            return res.status(400).json({
                message: "Job description is required"
            });
        }

        // PDF se text nikalo
        const resumeText = await extractText(
            req.file.buffer
        );

        if (!resumeText.trim()) {
            return res.status(400).json({
                message: "Could not extract resume text"
            });
        }

        // Gemini AI se analysis karao
        const result = await analyzeResume(
            resumeText,
            selfDescription || "",
            jobDescription
        );

        // MongoDB mein save karo
        const analysis = await Analysis.create({
            user: req.user._id,
            jobDescription,
            selfDescription: selfDescription || "",
            score: result.score,
            strengths: result.strengths,
            missingSkills: result.missingSkills,
            suggestions: result.suggestions,
            summary: result.summary
        });

        res.status(201).json({
            message: "Resume analyzed successfully",
            analysis
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getHistory = async (req, res) => {
    try {
        const history = await Analysis.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            history
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
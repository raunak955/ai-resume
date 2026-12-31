import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        jobDescription: {
            type: String,
            required: true
        },

        selfDescription: {
            type: String,
            default: ""
        },

        score: Number,

        strengths: [String],

        missingSkills: [String],

        suggestions: [String],

        summary: String
    },
    {
        timestamps: true
    }
);

const Analysis = mongoose.model(
    "Analysis",
    analysisSchema
);

export default Analysis;
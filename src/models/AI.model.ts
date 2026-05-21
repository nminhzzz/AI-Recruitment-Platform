import mongoose, { Schema } from "mongoose";

const aiAnalysisSchema = new Schema(
  {
    cvId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CV",
      required: true,
    },

    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    matchScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    matchedSkills: [
      {
        type: String,
        trim: true,
      },
    ],

    missingSkills: [
      {
        type: String,
        trim: true,
      },
    ],

    strengths: [
      {
        type: String,
        trim: true,
      },
    ],

    weaknesses: [
      {
        type: String,
        trim: true,
      },
    ],

    explanation: {
      type: String,
      default: "",
    },

    aiModel: {
      type: String,
      default: "gpt-4",
    },

    processingTime: {
      type: Number,
      default: 0,
    },

    embeddingSimilarity: {
      type: Number,
      default: 0,
    },

    recommendationLevel: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "MEDIUM",
    },
  },
  {
    timestamps: true,
  },
);

aiAnalysisSchema.index({ cvId: 1, jobId: 1 });

const AIAnalysis = mongoose.model(
  "AIAnalysis",
  aiAnalysisSchema,
  "ai_analysis",
);

export default AIAnalysis;

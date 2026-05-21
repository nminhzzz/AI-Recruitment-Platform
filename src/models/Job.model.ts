import mongoose, { Schema } from "mongoose";

const jobSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    requirements: [
      {
        type: String,
        trim: true,
      },
    ],

    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    salaryMin: {
      type: Number,
      default: 0,
    },

    salaryMax: {
      type: Number,
      default: 0,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    level: {
      type: String,
      enum: ["INTERN", "FRESHER", "JUNIOR", "MIDDLE", "SENIOR", "LEAD"],
      default: "JUNIOR",
    },

    employmentType: {
      type: String,
      enum: ["FULL_TIME", "PART_TIME", "REMOTE", "HYBRID"],
      default: "FULL_TIME",
    },

    status: {
      type: String,
      enum: ["OPEN", "CLOSED"],
      default: "OPEN",
    },

    benefits: [
      {
        type: String,
        trim: true,
      },
    ],

    applicationDeadline: {
      type: Date,
      default: null,
    },

    views: {
      type: Number,
      default: 0,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Job = mongoose.model("Job", jobSchema, "jobs");

export default Job;

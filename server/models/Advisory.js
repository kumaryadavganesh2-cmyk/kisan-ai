import mongoose from "mongoose";

const advisorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    crop: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    content: {
      type: String,
      required: true
    },

    language: {
      type: String,
      enum: ["Hindi", "English"],
      default: "Hindi"
    },

    sourceName: {
      type: String,
      required: true
    },

    sourceUrl: {
      type: String,
      default: ""
    },

    verified: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

const Advisory = mongoose.model(
  "Advisory",
  advisorySchema
);

export default Advisory;
import mongoose from "mongoose";

const querySchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000
    },

    language: {
      type: String,
      enum: ["Hindi", "English"],
      default: "Hindi"
    },

    crop: {
      type: String,
      default: "Unknown"
    },

    query_category: {
      type: String,
      default: "Unknown"
    },

    specific_entity: {
      type: String,
      default: "Unknown"
    },

    answer: {
      type: String,
      default: ""
    },

    sources: {
      type: [String],
      default: []
    },

    abstained: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const Query = mongoose.model("Query", querySchema);

export default Query;
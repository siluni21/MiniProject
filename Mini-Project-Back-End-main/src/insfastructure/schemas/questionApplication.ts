import mongoose from "mongoose";

const questionApplication = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
    },

    answers: [
  {
    questionId: { type: String, required: true },
    answer: { type: String, required: true },
  },
],
rating: { type: String },
date: {
  type: String,
  default: Date.now,}
});

const QuestionApplication = mongoose.model("QuestionApplication", questionApplication);

export default QuestionApplication;
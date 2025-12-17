import { Types } from "mongoose";
import OpenAI from "openai";
import QuestionApplication from "../insfastructure/schemas/questionApplication";
import Question from "../insfastructure/schemas/questions";

const client = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY 
});

export async function generateRating(questionApplicationId: Types.ObjectId) {
  try {
    // Find the question application
    const questionApplication = await QuestionApplication.findById(
      questionApplicationId
    );

    if (!questionApplication) {
      console.error("Question application not found");
      return;
    }

    console.log("Question Application found:", questionApplication);

    // Extract question IDs from answers and convert to ObjectId
    const questionIds = questionApplication.answers.map(answer => 
      new Types.ObjectId(answer.questionId)
    );

    console.log("Question IDs to search:", questionIds);

    // Find all questions corresponding to these IDs
    const questions = await Question.find({
      _id: { $in: questionIds }
    });

    console.log("Found questions:", questions);

    if (questions.length === 0) {
      console.error("No questions found for the provided IDs");
      return;
    }

    // Create question-answer pairs with better field checking
    const questionAnswerPairs = questionApplication.answers.map(answer => {
      const question = questions.find(q => q._id.toString() === answer.questionId.toString());
      
      // Try different possible field names for question text
      let questionText = "Unknown question";
      if (question) {
        questionText = question.question || 
                     question.answer1 || 
                     question.answer2 || 
                     question.answer3 || 
                     question.answer4 || 
                     "Question found but no text field";
      }
      
      return {
        question: questionText,
        answer: answer.answer
      };
    });

    console.log("Question-Answer pairs:", questionAnswerPairs);

    // Format the data for AI model
    const formattedQA = questionAnswerPairs
      .map(pair => `Q: ${pair.question}\nA: ${pair.answer}`)
      .join("\n\n");

    console.log("Formatted Q&A for AI:", formattedQA);

    // Send to OpenAI with more specific instructions for JSON response
    const completion = await client.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are evaluating job application responses. You must respond with valid JSON only. The response should be in this exact format: {\"status\": \"your_evaluation_here\"}"
        },
        {
          role: "user",
          content: `Please evaluate these job application responses and provide a rating (e.g., "No depression", "Mild depression", "Moderate depression", "Severe depression"):\n\n${formattedQA}\n\nRespond with valid JSON in this format: {"status": "your_rating"}`
        }
      ],
      model: "ft:gpt-3.5-turbo-0125:unimind-ai:mini-project:BQQqeq8d",
      temperature: 0.3, // Lower temperature for more consistent responses
    });

    const strResponse = completion.choices[0].message.content?.trim();
    console.log("Model response:", strResponse);

    if (!strResponse) {
      console.error("No response from OpenAI");
      return;
    }

    let response: { status?: string };
    try {
      // Clean the response before parsing
      const cleanedResponse = strResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      response = JSON.parse(cleanedResponse);
    } catch (err) {
      console.error("Failed to parse response:", err);
      console.error("Raw response:", strResponse);
      
      // Fallback: try to extract status from malformed JSON
      const statusMatch = strResponse.match(/"status"\s*:\s*"([^"]+)"/);
      if (statusMatch) {
        response = { status: statusMatch[1] };
        console.log("Extracted status from malformed JSON:", response.status);
      } else {
        return;
      }
    }

    if (!response.status) {
      console.error("No status in response");
      return;
    }

    // Update the question application with the rating
    const updatedApplication = await QuestionApplication.findByIdAndUpdate(
      questionApplicationId,
      { rating: response.status },
      { new: true }
    );

    console.log("Rating updated successfully:", response.status);
    return updatedApplication;
    
  } catch (error) {
    console.error("Error in generateRating:", error);
    throw error;
  }
}
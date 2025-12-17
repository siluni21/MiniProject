import express from "express";
import { createQuestionResponse, GetAllAnswersQuestion, GetQuestionApplicationById } from "../application/questionApplication";
import { requireAuth } from '@clerk/express'
import RequireAuthorizationMiddleware from "./middelware/requireAuth-middleware";

const questionAnswerRouter = express.Router(); 

questionAnswerRouter.route("/"). get(GetAllAnswersQuestion).post(createQuestionResponse);
questionAnswerRouter.route("/:id") .get(GetQuestionApplicationById);
questionAnswerRouter.route("/protected") ,requireAuth({ signInUrl: '/sign-in' }),RequireAuthorizationMiddleware;

export default questionAnswerRouter; 
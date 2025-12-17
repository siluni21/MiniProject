import express from "express";
import { createQuestion, GetAllQuestion, GetQuestionById } from "../application/questions";
import { ClerkExpressRequireAuth } from "@clerk/clerk-sdk-node";
import AuthorizationMiddelware from "./middelware/authorization-middleware";
import { requireAuth } from '@clerk/express'
import RequireAuthorizationMiddleware from "./middelware/requireAuth-middleware";

const questionRouter = express.Router(); 

questionRouter.route("/"). get(GetAllQuestion).post(createQuestion);
questionRouter.route("/:_id"). get(ClerkExpressRequireAuth({}), GetQuestionById);
questionRouter.route("/protected") ,requireAuth({ signInUrl: '/sign-in' }),RequireAuthorizationMiddleware;

export default questionRouter; 
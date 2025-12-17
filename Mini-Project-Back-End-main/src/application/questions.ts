import { NextFunction,Request, Response } from "express";
import Question from "../insfastructure/schemas/questions";
import { z } from "zod";
import ValidationError from "../domain/errors/validation-error";
import NotFoundError from "../domain/errors/not-found-error";

export const GetAllQuestion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const questions = await Question.find(); 
    return res.status(200) .json(questions); 
  } catch (error) {
    next(error);
  }
}

export const createQuestion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const questionSchema = z.object({
      question: z.string(),
      questionNumber: z.string(), 
      answer1: z.string(),
      answer2: z.string(),
      answer3: z.string(),
      answer4: z.string(),
    });

    const validationResult = questionSchema.safeParse(req.body);

    if (!validationResult.success) {
      throw new ValidationError(validationResult.error.message);
    }

    const validatedData = validationResult.data;

    console.log("Validated Data:", validatedData);

    await Question.create(validatedData);
    return res.status(201).send();

  } catch (error) {

    next(error);
  }
};

export const GetQuestionById = async (req: Request, res: Response, next: NextFunction) =>{

  try {
    const question = await Question.findById(req.params._id); 

    if(!question){
      throw new NotFoundError("Question not found")
    }

    return res.status(204) .send();
  } catch (error) {
    next(error);
  }
}

export const deleteQuestion = async (req: Request, res: Response, next: NextFunction) =>{
  try {
    const question = await Question.findByIdAndDelete(req.params._id); 

    if(!question){
      throw new NotFoundError("Question not found");
    }
    return res.status(204).send()
  } catch (error) {
    next(error);
  }
}

export const updateQuestion = async (req: Request, res: Response, next: NextFunction) =>{
  try {
    
    const questionToUpdate = Question.findById(req.params._id); 
    if(!questionToUpdate){
      throw new NotFoundError("Question not found");
    }

    const question = z.object({
      question: z.string(),
      answer1: z.string(),
      answer2: z.string(),
      answer3: z.string(),
      answer4: z.string(),
    });
    const validationResult = question.safeParse(req.body);

    if (!validationResult.success) {
      throw new ValidationError(validationResult.error.message);
    }

    await Question.findByIdAndUpdate(req.params._id, {question: req.body.question, answer1: req.body.answer1, answer2: req.body.answer2, answer3: req.body.answer3, answer4: req.body.answer4 }); 
    return res.status(204).send()

  } catch (error) {
    next(error)
  }
}
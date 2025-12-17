import { NextFunction,Request, Response } from "express";
import { Types } from 'mongoose';
import QuestionApplication from "../insfastructure/schemas/questionApplication";
import { generateRating } from "./rating";
import NotFoundError from "../domain/errors/not-found-error";


export const GetAllAnswersQuestion = async (req: Request, res: Response, next:NextFunction) => {

    try {
        const QuestionApplications = await QuestionApplication.find();
        return res.status(200).json(QuestionApplications);
        
    } catch (error) {
        next(error);
    }
    
  }

  export const GetQuestionApplicationById = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const { id } = req.params;
        let QuestionApplications;
        
        if (Types.ObjectId.isValid(id)) {

            QuestionApplications = await QuestionApplication.findById(id);
            
        } else {
            // Use findOne for custom string IDs (like your user_2nyNC0sbk75fEeOl7JZSReMzEdM)
            // Assuming you have a field like 'userId' or 'customId' in your schema
            QuestionApplications = await QuestionApplication.find({ userId: id });
            // OR if you have a different field name, change it accordingly:
            // question = await QuestionApplication.findOne({ customId: id });
        }
        
        if (!QuestionApplications) {
            throw new NotFoundError("Question not found");
        }
        
        return res.status(200).json(QuestionApplications);
        
    } catch (error) {
        next(error);
    }
}


export const createQuestionResponse = async(req: Request, res: Response, next:NextFunction) =>{

    try {
        const response = req.body; 
        const createQuestionApplication = await QuestionApplication.create(response); 
        console.log(response); 

        generateRating(createQuestionApplication._id);
        return res.status(201) .send(); 
        
    } catch (error) {
        next(error);
    }
}
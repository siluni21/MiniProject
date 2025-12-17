import { NextFunction,Request, Response } from "express";
import Treatments from "../insfastructure/schemas/treatmentPlan";

export const GetAllTreatments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const Treatment = await Treatments.find(); 
    return res.status(200) .json(Treatment); 
  } catch (error) {
    next(error);
  }
}

export const GetByTypeTreatments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { type } = req.params;
    
    // Normalize the type parameter (handle case sensitivity and variations)
    const normalizedType = type.trim();
    
    // Find treatment plan matching the specific depression type
    const treatmentPlan = await Treatments.findOne({
      type: normalizedType
    });

    if (!treatmentPlan) {
      return res.status(404).json({
        error: `No treatment plan found for depression type: ${normalizedType}`,
        type: normalizedType,
        lifestyle: [],
        treatments: []
      });
    }

    res.json({
      type: treatmentPlan.type,
      lifestyle: treatmentPlan.lifestyle || [],
      treatments: treatmentPlan.treatments || []
    });

  } catch (error) {
    console.error('Error fetching treatment plan:', error);
    res.status(500).json({
      error: 'Internal server error',
      type: req.params.type,
      lifestyle: [],
      treatments: []
    });
  }
}

export const createTreatmentPlan = async(req: Request, res: Response, next:NextFunction) =>{

    try {
        const response = req.body; 
        const createTreatment = await Treatments.create(response); 

        return res.status(201) .send(); 
        
    } catch (error) {
        next(error);
    }
}
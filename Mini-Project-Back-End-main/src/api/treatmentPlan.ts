import express from "express";
import { createTreatmentPlan, GetAllTreatments, GetByTypeTreatments } from "../application/treatmentPlan";

const treatmentRouter = express.Router(); 

treatmentRouter.route("/"). get(GetAllTreatments).post(createTreatmentPlan);
treatmentRouter.route("/:type"). get(GetByTypeTreatments);


export default treatmentRouter; 
import "dotenv/config";
import express from "express";
import questionRouter from "./api/question";
import cors from "cors";  
import questionAnswerRouter from "./api/questionAnswer";
import { connectDB } from "./insfastructure/db";
import GlobalErrorHaddelingMiddelware from "./api/middelware/global-error-handler";
import { clerkMiddleware } from '@clerk/express'
import treatmentRouter from "./api/treatmentPlan";


const app = express();
app.use(express.json());
app.use(cors());

connectDB(); 

app.use("/questions", questionRouter); 
app.use("/questionAnswer", questionAnswerRouter);
app.use("/treatments", treatmentRouter)




app.use(GlobalErrorHaddelingMiddelware)
app.use(clerkMiddleware())

app.listen(8000, () => console.log("Server is listening on port 8000."));

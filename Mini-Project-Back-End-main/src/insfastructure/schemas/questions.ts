import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
    question:{
        type: String, 
        required: true, 
    }, 

    questionNumber:{
        type: String, 
        required: true,
    },

    answer1:{
        type: String, 
        required: true,
    },

    answer2:{
        type: String, 
        required: true,
    },

    answer3:{
        type: String, 
        required: true,
    },

    answer4:{
        type: String, 
        required: true,
    },
    
})

const Question = mongoose.model("questions", questionSchema); 

export default Question; 
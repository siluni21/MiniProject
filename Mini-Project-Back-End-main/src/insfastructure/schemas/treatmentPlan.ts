import mongoose from "mongoose";

const treatmentSchema = new mongoose.Schema({
    type:{
        type: String, 
        required: true, 
    }, 
    lifestyle: {
        type: [String], 
    },
    treatments: {
        type: [String], 
    }
})

const Treatments = mongoose.model("medicationPlan",treatmentSchema);

export default Treatments; 
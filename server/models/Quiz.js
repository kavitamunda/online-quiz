const mongoose = require("mongoose");

const QuizSchema = new mongoose.Schema({
    title:String,
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    questions:[
        {
            question:String,
            options:[String],
            answer:String
        }
    ]
});

module.exports = mongoose.model("Quiz", QuizSchema);
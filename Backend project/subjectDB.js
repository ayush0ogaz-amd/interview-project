
const mongoose = require("mongoose")

const subjectSchema = new mongoose.Schema({
    id:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    name:{
        type:String,
        required:true,
        trim:true
    }
});


const Subject = mongoose.model('Subject',subjectSchema);

module.exports=Subject;
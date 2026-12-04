const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        
        name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 60,
        set: value =>
        value
            .trim()
            .toLowerCase()
            .replace(/\b\w/g, char => char.toUpperCase())
        },
        email:{
            type: String,
            required: true,
            unique: true,
            trim:true,
            lowercase: true,
        },
        password:{
            type: String,
            required: true,
            select: false
        },
        resetPasswordToken: {
            type: String,
            default: undefined,
            select: false,
        },

        resetPasswordExpires: {
            type: Date,
            default: undefined,
            select: false,
        },
        username: {
        type: String,
        unique: true,
        trim: true,
        sparse: true,
        lowercase: true,
        minlength: 3,
        maxlength: 30,
        match: /^[a-z0-9-]+$/
    },
            profile:{
            bio:{
                type: String,
                default: "",
            },
            location:{
                type: String,
                default:"",
            },
            website:{
                type:String,
                default:"",
            },
            github:{
                type: String,
                default:"",
            },
            linkedin: {
                type: String,
                default:"",
            },
            avatar:{
                type: String,
                default: ""
            },
            contactEmail: {
                type: String,
                trim: true,
                lowercase: true,
                default: "",
            },

            phone: {
                type: String,
                trim: true,
                default: "",
            },
        },

    },{
        timestamps:true,
    }
);
 module.exports = mongoose.model("User", userSchema);
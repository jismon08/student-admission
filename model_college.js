const mongoose = require("./db");

const CollegeSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    city: {
        type: String,
        required: true
    },

    course: {
        type: String,
        required: true
    },

    rating: {
        type: Number,
        default: 0
    }

});

module.exports = mongoose.model("College", CollegeSchema);
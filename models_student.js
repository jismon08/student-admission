const mongoose = require("./db");

const StudentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    course: {
        type: String,
        required: true
    },

    college: {
        type: String,
        required: true
    }

});

module.exports = mongoose.model("Student", StudentSchema);
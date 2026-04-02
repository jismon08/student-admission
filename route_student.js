const express = require("express");
const router = express.Router();

const Student = require("./models_student");


/* APPLY FOR ADMISSION */

router.post("/apply", async (req, res) => {

    try {

        const student = new Student({

            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            course: req.body.course,
            college: req.body.college

        });

        const savedStudent = await student.save();

        res.json({
            message: "Application Submitted Successfully",
            student: savedStudent
        });

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});


/* GET ALL STUDENTS */

router.get("/students", async (req, res) => {

    try {

        const students = await Student.find();
        res.json(students);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});

module.exports = router;
const express = require("express");
const router = express.Router();

const College = require("./model_college");


/* GET ALL COLLEGES */

router.get("/colleges", async (req, res) => {

    try {

        const colleges = await College.find();
        res.json(colleges);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});


/* ADD COLLEGE */

router.post("/addCollege", async (req, res) => {

    try {

        const college = new College({

            name: req.body.name,
            city: req.body.city,
            course: req.body.course,
            rating: req.body.rating

        });

        const savedCollege = await college.save();

        res.json(savedCollege);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});

module.exports = router;
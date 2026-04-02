const express = require("express");
const cors = require("cors");

const connectDB = require("./db"); // ✅ import function

const collegeRoutes = require("./route_college");
const studentRoutes = require("./route_student");

const app = express();

/* CONNECT DATABASE */
connectDB(); // ✅ call it

/* MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* ROUTES */
app.use("/api", collegeRoutes);
app.use("/api", studentRoutes);

/* TEST ROUTE */
app.get("/", (req, res) => {
    res.send("Admission Backend Running");
});

/* SERVER */
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
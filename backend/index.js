// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const purchaseRoutes = require("./routes/purchases");
// const transferRoutes = require("./routes/transfers");
// const assignmentRoutes = require("./routes/assignments");

// const app = express();

// app.use(cors());
// app.use(express.json());

// mongoose.connect(process.env.MONGO_URI)
// .then(() => console.log("MongoDB Connected"))
// .catch((err) => console.log(err));

// app.use("/api/purchases", purchaseRoutes);
// app.use("/api/transfers", transferRoutes);
// app.use("/api/assignments", assignmentRoutes);

// app.listen(5000, () => {
//     console.log("Server running on port 5000");
// });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const purchaseRoutes = require("./routes/purchases");
const transferRoutes = require("./routes/transfers");
const assignmentRoutes = require("./routes/assignments");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// AUTH ROUTES

app.use("/api/auth", authRoutes);


// OTHER ROUTES

app.use("/api/purchases", purchaseRoutes);

app.use("/api/transfers", transferRoutes);

app.use("/api/assignments", assignmentRoutes);


app.listen(5000, () => {

    console.log("Server running on port 5000");

});
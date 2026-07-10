const express = require("express");
const app = express();
const dotenv = require("dotenv").config();
const connectDb = require("./config/dbConnection");

connectDb();

const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use(require("./middleware/errorHandler"));
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
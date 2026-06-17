require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.use("/", require("./routes/movieRoutes"));

app.listen(process.env.PORT || 8000, (err) => {
    if(!err){

        console.log("Server Running http://localhost:8000");
    } else{
        console.log("error ===>", err);

    }
});
import express from "express";
import contactRoutes from "./routes/contact.js";
import connectDb from "./config/database.js";

const PORT = process.env.PORT;
const app = express();
connectDb();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));


app.use(contactRoutes);

app.listen(PORT, () => {console.log("Server is running")});
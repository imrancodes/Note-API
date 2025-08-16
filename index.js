import express from "express";
import mongoDbConnection from "./connection.js";
import dotenv from "dotenv";
import userRoute from "./routes/user.js";
import noteRoute from "./routes/note.js";

const app = express();
dotenv.config();

app.use(express.json());
app.use('/', userRoute);
app.use('/notes', noteRoute);

mongoDbConnection(process.env.URL)
  .then(() => {
    console.log("Database Connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(process.env.PORT, () =>
  console.log(`Server running on http://localhost:${process.env.PORT}`)
);

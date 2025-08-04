import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/configs/db.js"
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./src/routes/userRouter.js"



dotenv.config();
const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use(express.json());
app.use(cookieParser());


app.use("/user", userRouter )

app.use((err, req, res, next) => {
  const errormessage = err.message || "Internal Server Error";
  const errorCode = err.statusCode || 500;
  res.status(errorCode).json({ message: errormessage });
});

const port = process.env.PORT || 2323;

app.listen(port, async () => {
  console.log(`Server Started at ${port}`);

  try {
    await connectDB();


  } catch (error) {
    console.log(error);
    process.exit(1);
    

  }
});

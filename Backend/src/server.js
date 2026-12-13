import 'dotenv/config';
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from './config/Mongodb.js';
import authRouter from './routes/AuthRoutes.js';
import userRouter from "./routes/UserRoutes.js";
import chatRoutes from "./routes/chatroutes.js";
import contactRoutes from "./routes/contactRoutes.js";

const app = express();
const port = process.env.PORT || 5000;
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

if (!process.env.MONGODB_URL) {
  throw new Error("MONGODB_URL must be set before starting the API.");
}

if (
  !process.env.JWT_SECRET ||
  process.env.JWT_SECRET.length < 32 ||
  /replace|example|changeme/i.test(process.env.JWT_SECRET)
) {
  throw new Error("JWT_SECRET must be set to a random value of at least 32 characters.");
}

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: allowedOrigins, credentials: true }));

app.get('/', (req, res) => res.send("API is working."));
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use("/api", chatRoutes);
app.use("/api/contact", contactRoutes);

await connectDB();
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

export default app;

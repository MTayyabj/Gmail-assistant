import express from "express";
import { getMessage } from "../controllers/MsgControllers.js";
import userAuth from "../middlewares/UserAuth.js";

const router = express.Router();

router.post("/chat", userAuth, getMessage);

export default router;

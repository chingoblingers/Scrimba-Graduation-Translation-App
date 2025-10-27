import dotenv from "dotenv";
dotenv.config();
import {GoogleGenAI} from "@google/genai"
const ai = new GoogleGenAI(process.env.GOOGLE_API_KEY)
import { Router } from "express";
import generateContent from "../services/ai.services.js";

const router = Router();


router.get("/",async (req,res)=>{
    const prompt = req.query.prompt;
    const response = await generateContent(prompt);
    console.log(response);
    res.status(200).json({response});
})


export default router;
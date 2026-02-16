import dotenv from "dotenv";
import express from "express";
import Groq from "groq-sdk";

dotenv.config();

const router = express.Router();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

router.post("/api/generate-jd", async (req, res) => {
  try {
    const { role } = req.body;

    if (!role) {
      return res.status(400).json({ message: "Role is required" });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",  // ✅ updated model
      messages: [
        {
          role: "user",
          content: `Generate a professional job description for ${role}`,
        },
      ],
    });

    res.json({
      result: completion.choices[0].message.content,
    });

  } catch (error) {
    console.error("Generate JD Error:", error);
    res.status(500).json({ message: "Failed to generate JD" });
  }
});


router.post("/api/analyse", async (req, res) => {
  try {
    const { resumeText, jdText } = req.body;

    if (!resumeText || !jdText) {
      return res.status(400).json({
        message: "Resume text and JD text are required",
      });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",  // ✅ updated model
      messages: [
        {
          role: "user",
          content: `
Compare the following Resume and Job Description.

Resume:
${resumeText}

Job Description:
${jdText}

Give:
1. Matching skills
2. Missing skills
3. Skill gap percentage
4. Suggestions to improve
          `,
        },
      ],
    });

    res.json({
      result: completion.choices[0].message.content,
    });

  } catch (error) {
    console.error("Analyze Gap Error:", error);
    res.status(500).json({ message: "Failed to analyze skill gap" });
  }
});

export default router;

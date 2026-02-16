import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import fs from "fs";
import Groq from "groq-sdk";
import multer from "multer";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

//const __filename = fileURLToPath(import.meta.url);
//const __dirname = path.dirname(__filename);
// Configuration to handle Node environment
process.env.PDFJS_DISABLE_FONT_FACE = "true";


// FIXED: Removed the path.join line that was causing the URL scheme error.
// We set workerSrc to false to tell PDF.js to run in the main thread.
// pdfjsLib.GlobalWorkerOptions.workerSrc = false;

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const upload = multer({
  dest: "uploads/",
});

let storedResumeText = "";

app.post("/api/upload-resume", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filePath = req.file.path;
    const data = new Uint8Array(fs.readFileSync(filePath));

    const loadingTask = pdfjsLib.getDocument({
      data,
      disableWorker: true,
      useSystemFonts: true,
    });

    const pdf = await loadingTask.promise;
    let textContent = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const text = await page.getTextContent();
      const strings = text.items.map((item) => item.str);
      textContent += strings.join(" ") + "\n";
    }

    storedResumeText = textContent.trim();

    // Properly destroy the document instance to release the file handle
    await pdf.destroy();

    // Small delay ensures Windows file system releases the lock before next upload
    setTimeout(() => {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }, 100);

    if (!storedResumeText) {
      return res.status(400).json({ error: "Could not extract text from resume" });
    }

    res.json({ message: "Resume updated successfully" });

  } catch (error) {
    console.error("Resume Upload Error:", error);
    // Cleanup even if it fails
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: "Failed to parse resume" });
  }
});


app.post("/api/generate-jd", async (req, res) => {
  try {
    const { role } = req.body;

    if (!role) {
      return res.status(400).json({ error: "Target job role is required" });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `Generate a professional job description for the role of ${role}. Include responsibilities, required skills, and qualifications.`,
        },
      ],
    });

    res.json({
      jd: completion.choices[0].message.content,
    });

  } catch (error) {
    console.error("Generate JD Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to generate JD" });
  }
});


app.post("/api/analyse", async (req, res) => {
  try {
    const { role, jobDescription } = req.body;

    if (!storedResumeText) {
      return res.status(400).json({ error: "Please upload resume first" });
    }

    if (!role || !jobDescription) {
      return res.status(400).json({ error: "Role and Job Description are required" });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `
You are an AI career advisor.

Target Role:
${role}

Job Description:
${jobDescription}

User Resume:
${storedResumeText}

Analyze and provide:

1. Matching skills
2. Missing technical skills
3. Missing soft skills
4. Skill gap summary
5. Suggestions to improve

Return in clear bullet points.
          `,
        },
      ],
    });

    res.json({
      analysis: completion.choices[0].message.content,
    });

  } catch (error) {
    console.error("Analyze Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to analyze skill gap" });
  }
});


app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on http://0.0.0.0:5000");
});
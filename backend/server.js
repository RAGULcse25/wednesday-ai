const express = require('express');
const cors = require('cors');
const path = require('path');

require('dotenv').config({ path: path.join(__dirname, '.env') });
const axios = require('axios');
const mongoose = require('mongoose'); // Puthusa add pannadhu
const { GoogleGenerativeAI } = require('@google/generative-ai');
const Groq = require('groq-sdk');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function generateAIResponse(systemPrompt, userPrompt) {
    try {
        console.log("🤖 Attempting Gemini 1.5 Flash...");
        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash",
            systemInstruction: systemPrompt
        });
        const result = await model.generateContent(userPrompt);
        return result.response.text();
    } catch (geminiError) {
        console.error("⚠️ Gemini Failed:", geminiError.message);
        console.log("🚀 Falling back to Groq (llama-3.1-8b-instant)...");

        try {
            const chatCompletion = await groq.chat.completions.create({
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: userPrompt }
                ],
                model: "llama-3.1-8b-instant",
            });
            return chatCompletion.choices[0].message.content;
        } catch (groqError) {
            console.error("❌ Groq also failed:", groqError.message);
            throw new Error("Both AI models failed to generate a response.");
        }
    }
}
const bcrypt = require('bcryptjs'); // Using bcryptjs for easier windows install
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'wednesday_super_secret';
const app = express();
// Frontend (Port 5173) backend kooda pesa CORS allow panrom
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// 🗄️ MongoDB Connection (Atlas / Local)
mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000 // Fail quickly if connection is blocked
})
    .then(() => console.log('🟢 MongoDB Connected Successfully!'))
    .catch((err) => console.error('🔴 MongoDB Connection Error:', err));

// 👤 User Schema & Model
const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
const User = mongoose.model('User', userSchema);

// 📝 Project Schema & Model
const projectSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    prompt: String,
    components: [String],
    createdAt: { type: Date, default: Date.now }
});
const Project = mongoose.model('Project', projectSchema);

// ---- AUTH ROUTES ----
app.post('/api/register', async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ error: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ email, password: hashedPassword });
        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        console.error("Registration Error Handler:", err);
        res.status(500).json({ error: "Error registering user: " + err.message });
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ error: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ token, email: user.email });
    } catch (err) {
        console.error("Login Error Handler:", err);
        res.status(500).json({ error: "Error logging in: " + err.message });
    }
});

// JWT Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: "Access denied. No token provided." });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: "Invalid token" });
        req.user = user;
        next();
    });
};

// AI API Route (The Brain)
app.post('/api/chat', authenticateToken, async (req, res) => {
    try {
        const { messages, projectId, currentComponents } = req.body;

        let systemPrompt = 'You are a UI architect. DO NOT write HTML/CSS. Based on the user prompt, return STRICTLY a JSON array of strings representing the components needed. Available components exactly as named: ["Navbar", "Hero", "HeroModern", "Stats", "Pricing", "PricingTable", "Features", "LoginForm", "Footer", "Dashboard", "Profile", "ContactForm", "ChessGame", "ChatInterface", "Timeline", "Testimonials", "FAQ", "Steps", "Carousel", "Drawer"]. Example output: ["Navbar", "Dashboard", "Footer"]. You can now assemble full dashboards and profile pages using these new blocks. DO NOT invent or modify component names. You MUST use EXACTLY the strings from this list and nothing else: ["Navbar", "Hero", "HeroModern", "Stats", "Pricing", "PricingTable", "Features", "LoginForm", "Footer", "Dashboard", "Profile", "ContactForm", "ChessGame", "ChatInterface", "Timeline", "Testimonials", "FAQ", "Steps", "Carousel", "Drawer"]. For example, you must output "Profile", NEVER "ProfileSection".';
        if (currentComponents && currentComponents.length > 0) {
            systemPrompt = `You are a UI orchestrator. The current UI has these components: ${JSON.stringify(currentComponents)}. The user asks: [${messages.slice().reverse().find(msg => msg.role === 'user')?.content || ''}]. Add, remove, or reorder components to fulfill the request. Return STRICTLY a JSON array of the updated component list from the allowed list: ["Navbar", "Hero", "HeroModern", "Stats", "Pricing", "PricingTable", "Features", "LoginForm", "Footer", "Dashboard", "Profile", "ContactForm", "ChessGame", "ChatInterface", "Timeline", "Testimonials", "FAQ", "Steps", "Carousel", "Drawer"]. You can assemble full dashboards and profile pages using these new blocks. DO NOT invent or modify component names. You MUST use EXACTLY the strings from this list and nothing else: ["Navbar", "Hero", "HeroModern", "Stats", "Pricing", "PricingTable", "Features", "LoginForm", "Footer", "Dashboard", "Profile", "ContactForm", "ChessGame", "ChatInterface", "Timeline", "Testimonials", "FAQ", "Steps", "Carousel", "Drawer"]. For example, you must output "Profile", NEVER "ProfileSection".`;
        }

        const builderUserPrompt = messages.map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n\n') + "\n\nRespond ONLY with the final JSON array.";
        const aiMessage = await generateAIResponse(systemPrompt, builderUserPrompt);

        // 🧹 Extract JSON array using regex
        const arrayMatch = aiMessage.match(/\[[\s\S]*?\]/);
        let componentArray = [];

        if (arrayMatch) {
            try {
                // Ensure we only parse actual string arrays
                const parsed = JSON.parse(arrayMatch[0]);
                if (Array.isArray(parsed)) {
                    componentArray = parsed.map(item => typeof item === 'string' ? item : (typeof item === 'object' && item !== null ? Object.keys(item)[0] : '')).filter(Boolean);
                }
            } catch (err) {
                console.error("Failed to parse JSON array:", err.message);
            }
        }

        const lastUserPrompt = messages.slice().reverse().find(msg => msg.role === 'user')?.content || 'Unknown Prompt';

        // 🧠 TASK 2: Critic/Reviewer Agent Call (Self-Correction)
        let finalComponentArray = componentArray;

        try {
            const criticSystemPrompt = `You are an expert UI/UX Reviewer. DO NOT invent or modify component names. You MUST use EXACTLY the strings from this list and nothing else: ["Navbar", "Hero", "HeroModern", "Stats", "Pricing", "PricingTable", "Features", "LoginForm", "Footer", "Dashboard", "Profile", "ContactForm", "ChessGame", "ChatInterface", "Timeline", "Testimonials", "FAQ", "Steps", "Carousel", "Drawer"]. Return STRICTLY a JSON array.`;
            const criticUserPrompt = `The Builder Agent suggested this component array: ${JSON.stringify(componentArray)} for the user request: [${lastUserPrompt}]. Evaluate if this is a complete and logical UI. For example, if it's a full page, does it have a Navbar and Footer? If it's a form, does it make sense? Add or remove components from the allowed list to fix any missing logic. Return STRICTLY the final corrected JSON array.`;

            const criticMessage = await generateAIResponse(criticSystemPrompt, criticUserPrompt);
            const criticArrayMatch = criticMessage.match(/\[[\s\S]*?\]/);

            if (criticArrayMatch) {
                const parsedCritic = JSON.parse(criticArrayMatch[0]);
                if (Array.isArray(parsedCritic)) {
                    finalComponentArray = parsedCritic.map(item => typeof item === 'string' ? item : (typeof item === 'object' && item !== null ? Object.keys(item)[0] : '')).filter(Boolean);
                    console.log("🛠️ Critic corrected array to:", finalComponentArray);
                }
            }
        } catch (criticError) {
            console.error("Critic API Error:", criticError.message);
            // Fallback to the Builder's original array if Critic fails
        }

        let savedProjectId = projectId;

        if (projectId) {
            // Update existing project
            await Project.findOneAndUpdate({ _id: projectId, userId: req.user.userId }, {
                prompt: lastUserPrompt,
                components: finalComponentArray
            });
        } else {
            // Save generated output to database as a new Project
            const newProject = new Project({
                userId: req.user.userId,
                prompt: lastUserPrompt,
                components: finalComponentArray
            });
            const saved = await newProject.save();
            savedProjectId = saved._id;
        }

        res.json({ reply: finalComponentArray, projectId: savedProjectId });
    } catch (error) {
        console.error("AI API Error:", error.message);
        res.status(500).json({ error: "Failed to fetch response from AI" });
    }
});

// GET Route to fetch all saved projects
app.get('/api/projects', authenticateToken, async (req, res) => {
    try {
        const projects = await Project.find({ userId: req.user.userId }).sort({ createdAt: -1 });
        res.json(projects);
    } catch (error) {
        console.error("Error fetching projects:", error.message);
        res.status(500).json({ error: "Failed to fetch projects" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Wednesday_AI Backend is running on http://localhost:${PORT}`);
});
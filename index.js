const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Mock translation endpoint (for now, or use a real API if keys are provided)
app.post('/translate', (req, res) => {
    const { text, target } = req.body;
    console.log(`Translating: "${text}" to ${target}`);
    
    // Simple mock translation for demonstration
    // In a real scenario, you'd use Google Translate API, DeepL, etc.
    const mockTranslations = {
        "hello": "مرحباً",
        "how": "كيف",
        "are": "تكون",
        "you": "أنت",
        "world": "عالم"
    };
    
    const result = mockTranslations[text.toLowerCase()] || `[ترجمة: ${text}]`;
    
    res.json({ result });
});

app.get('/', (req, res) => {
    res.send('Translation API is running.');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

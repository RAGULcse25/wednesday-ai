const axios = require('axios');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function run() {
    try {
        const response = await axios.get(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
        const data = response.data;
        console.log("Gemini Models:", data.models.map(m => m.name).filter(n => n.includes('flash')));
    } catch (e) {
        if (e.response) {
            console.error(e.response.data);
        } else {
            console.error(e.message);
        }
    }
}
run();

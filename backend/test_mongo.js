const mongoose = require('mongoose');
const path = require('path');
const dns = require('dns');

try {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {
    console.error('DNS Override failed:', e.message);
}

require('dotenv').config({ path: path.join(__dirname, '.env') });

console.log('Attempting to connect to MongoDB...');
mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => {
        console.log('🟢 MongoDB Connected Successfully!');
        process.exit(0);
    })
    .catch((err) => {
        console.error('🔴 MongoDB Connection Error:', err);
        process.exit(1);
    });

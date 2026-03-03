const { MongoClient } = require('mongodb');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function testConnection() {
    console.log("Testing connection string:", process.env.MONGO_URI);
    const client = new MongoClient(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 5000
    });

    try {
        await client.connect();
        console.log("🟢 Connected successfully to server");
        const db = client.db("wednesday_ai");
        const collections = await db.listCollections().toArray();
        console.log("Collections:", collections.map(c => c.name));
    } catch (err) {
        console.error("🔴 Connection failed:");
        console.error(err);
    } finally {
        await client.close();
    }
}

testConnection();

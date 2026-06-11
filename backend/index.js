import dotenv from 'dotenv';
dotenv.config();

import { app } from './app.js';
import mongoose from 'mongoose';



async function setup() {
    try {
        let mongodURI = process.env.DB_CONNECTION_STRING;
        if (!mongodURI) {
            console.error(`Cannot start, no database configured. Set environment variable DB_CONNECTION_STRING. Use "memory" for MongoMemoryServer`);
            process.exit(1);
        }

        await mongoose.connect(mongodURI);
        console.log(`mongodb connected succesfully`);
    } catch(error) {
        console.log(error);
    }

    const port = process.env.HTTP_PORT;

    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}

setup();


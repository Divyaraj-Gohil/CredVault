import mongoose from 'mongoose';

import { env } from '@/lib/env';

const MONGODB_URI = env.mongodbUri;

if (!MONGODB_URI) {
    throw new Error('MongoDB URI is missing');
}

declare global {
    var mongooseConnection:
        | {
            conn: typeof mongoose | null;
            promise: Promise<typeof mongoose> | null;
        }
        | undefined;
}

const cached = global.mongooseConnection || {
    conn: null,
    promise: null,
};

export async function connectDB() {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URI, {
            dbName: 'credvault',
        });
    }

    cached.conn = await cached.promise;

    global.mongooseConnection = cached;

    return cached.conn;
}
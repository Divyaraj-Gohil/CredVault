import { jwtVerify } from 'jose';

import { env } from '@/lib/env';
import { JwtPayload } from '@/types';

const secret = new TextEncoder().encode(env.jwtSecret);

export async function verifyToken(token: string) {
    try {
        const { payload } = await jwtVerify(
            token,
            secret,
        );

        return payload as JwtPayload;
    } catch {
        return null;
    }
}
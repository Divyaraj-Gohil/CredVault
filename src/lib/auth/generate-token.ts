import { SignJWT } from 'jose';

import { env } from '@/lib/env';
import { JwtPayload } from '@/types';

const secret = new TextEncoder().encode(env.jwtSecret);

export async function generateToken(payload: JwtPayload) {
    return await new SignJWT(payload)
        .setProtectedHeader({
            alg: 'HS256',
        })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(secret);
}
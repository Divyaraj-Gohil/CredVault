import { cookies } from 'next/headers';

import { COOKIE_NAME } from '@/lib/auth/auth-cookie';
import { verifyToken } from '@/lib/auth/verify-token';

export async function getAuthUser() {
    const cookieStore = await cookies();

    const token = cookieStore.get(COOKIE_NAME);

    if (!token) {
        return null;
    }

    return verifyToken(token.value);
}
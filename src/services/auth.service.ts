import bcrypt from 'bcryptjs';

import { findUserByEmail } from '@/repositories/user.repository';

export async function loginUser(
    email: string,
    password: string,
) {
    const user = await findUserByEmail(email);

    if (!user) {
        throw new Error('Invalid credentials');
    }

    const isPasswordValid =
        await bcrypt.compare(
            password,
            user.passwordHash,
        );

    if (!isPasswordValid) {
        throw new Error('Invalid credentials');
    }

    return user;
}
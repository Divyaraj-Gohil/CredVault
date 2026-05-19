import { UserModel } from '@/models/user.model';

export async function findUserByEmail(
    email: string,
) {
    return UserModel.findOne({
        email,
    });
}
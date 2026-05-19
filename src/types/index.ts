export type Role = 'admin' | 'developer';

export type JwtPayload = {
    userId: string;
    organizationId: string;
    role: 'admin' | 'developer';
};
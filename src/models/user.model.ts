import mongoose, {
    Schema,
    model,
    models,
} from 'mongoose';

const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },

        passwordHash: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    },
);

export const UserModel =
    models.User ||
    model('User', userSchema);
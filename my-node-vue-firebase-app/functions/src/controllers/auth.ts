import { Request, Response } from 'express';
import admin from '../utils/firebaseAdmin';

export const registerUser = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
        const userRecord = await admin.auth().createUser({
            email,
            password,
        });
        res.status(201).json({ uid: userRecord.uid });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const loginUser = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
        const userRecord = await admin.auth().getUserByEmail(email);
        // Here you would typically verify the password using a library like bcrypt
        // For simplicity, we are skipping password verification
        res.status(200).json({ uid: userRecord.uid });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const logoutUser = async (req: Request, res: Response) => {
    // Handle logout logic, typically by invalidating the session or token
    res.status(200).json({ message: 'User logged out successfully' });
};
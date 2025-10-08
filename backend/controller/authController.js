import User from '../models/user.js';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { sendResetEmail } from '../utils/mailer.js';
const JWT_SECRET = process.env.JWT_SECRET || 'airtel@123';


//signup controller
export const signup = async (req, res) => {
    try {
        const { firstname, lastname, email, password } = req.body;
      
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        
        const newUser = await User.create({ firstname, lastname, email, password });
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

//login controller
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const isMatch = await existingUser.matchPassword(password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const token = jwt.sign({ id: existingUser._id }, JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ token });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

//Get user details controller
export const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password -resetToken -resetTokenExpiry');
        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

//forgot password controller
export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            return res.status(400).json({ message: 'User with this email does not exist' });
        }
        const resetToken = crypto.randomBytes(32).toString('hex');
        const resetTokenExpiry = Date.now() + 5 * 60 * 1000;
        existingUser.resetToken = resetToken;
        existingUser.resetTokenExpiry = resetTokenExpiry;
        await existingUser.save();
        sendResetEmail(existingUser.email, resetToken);
        res.json({ message: 'Password reset email sent' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

//reset password controller
export const resetPassword = async (req, res) => {
    try {
        const {token} = req.params;
        const { newPassword, confirmPassword } = req.body;
        if (newPassword !== confirmPassword) {
            return res.status(400).json({ message: 'Passwords do not match' });
        }
       
        const existingUser = await User.findOne({ resetToken: token, resetTokenExpiry: { $gt: Date.now() } });
        if (!existingUser) {
            return res.status(400).json({ message: 'Invalid or expired token' });
        }
        existingUser.password = newPassword;
        existingUser.resetToken = undefined;
        existingUser.resetTokenExpiry = undefined;
        await existingUser.save();
        res.json({ message: 'Password reset successful' });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
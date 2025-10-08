
import express from 'express';
import jwt from 'jsonwebtoken';
import { signup, login, getUser, forgotPassword, resetPassword } from '../controller/authController.js';

import {authMiddleware} from "../middlewares/authmiddleware.js";

const router = express.Router();


router.post('/signup', signup);
router.post('/login', login);
router.get('/getuser', authMiddleware, getUser);
router.post('/forgotpassword', forgotPassword);
router.post('/resetpassword/:token', resetPassword);

export default router;
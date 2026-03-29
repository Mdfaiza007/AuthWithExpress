import express from 'express';
import authController from '../controller/authController.js';

const authRouter = express.Router();

authRouter.post('/signup', authController.signup); // post use to created and koi data leak nhi ho isliye bhi post use karte hai
authRouter.post('/signin',authController.signin)

export default authRouter;
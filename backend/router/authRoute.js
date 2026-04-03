import express from 'express';
import authController from '../controller/authController.js';
import jwtAuth from '../middleware/jwtAuth.middleware.js';

const authRouter = express.Router();

authRouter.post('/signup', authController.signup); // post use to created and koi data leak nhi ho isliye bhi post use karte hai
authRouter.post('/signin',authController.signin);
authRouter.get('/getUser',jwtAuth,authController.getUser);  // jwtAuth is middleware
authRouter.get('/logout',jwtAuth,authController.logout);

export default authRouter;
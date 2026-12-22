// Developers:
//1. Inon Davidov
//2. Orel Shabat

import Express from 'express';
import { addNewUser } from '../controllers/user_controller.js';

const userRouter = Express.Router();

userRouter.post('/signup', addNewUser);

export default userRouter;

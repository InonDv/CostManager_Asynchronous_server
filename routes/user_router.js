import Express from 'express';
import { addNewUser } from '../controllers/user_controller.js';

const userRouter = Express.Router();

userRouter.post('/signup', addNewUser);

export default userRouter;

import express from "express";
import { register, loginUser, GetInformation } from '../controllers/auth.controller.js';
import { validateUserCreation, validateUserLogin } from '../middlewares/auth.middleware.js';
import { authenticate, isAllowed } from '../middlewares/common.middleware.js'

const router = express.Router();

router.post('/register', validateUserCreation ,register);
router.post('/login',validateUserLogin ,loginUser);
router.get('/me', authenticate, isAllowed('user') ,GetInformation)

export default router
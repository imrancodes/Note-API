import express from "express";
import { handleLogin, handleLogout, handleSignUp } from "../controller/user.js";

const userRoute = express.Router();

userRoute.post('/signup', handleSignUp);
userRoute.post('/login', handleLogin);
userRoute.get('/logout', handleLogout);

export default userRoute;
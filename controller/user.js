import USER from "../model/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const handleSignUp = (req, res) => {
  const { username, email, password } = req.body;

  bcrypt.hash(password, 10, async (err, hash) => {
    const result = await USER.create({
      userName: username,
      email,
      password: hash,
    });

    const token = jwt.sign({ id: result._id, email }, process.env.JWT_SECRET);
    res.cookie("token", token);
    console.log(token);
    res.send({ msg: "User created successfully", user: result });
  });
};

export const handleLogin = async (req, res) => {
  const { email, password } = req.body;
  const user = await USER.findOne({ email });

  if (!user) {
    res.send({ msg: "Something went wrong" });
  }

  bcrypt.compare(password, user.password, (err, result) => {
    if (result) {
      const token = jwt.sign(
        { id: user._id, email: user.email },
        process.env.JWT_SECRET
      );
      res.cookie("token", token);
      console.log(token);
      res.send({ msg: "Login successfully" });
    } else {
      res.send({ msg: "Something went wrong" });
    }
  });
};

export const handleLogout = async (req, res) => {
  res.cookie("token", "", { httpOnly: true, expires: new Date(0) });
  res.send({ msg: "logout successfully" });
};

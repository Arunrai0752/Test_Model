import User from "../models/UserModel.js";
import bcrypt from "bcrypt";
import gentoken from "../utils/auth.js";



export const GetProfile = async (req, res, next) => {
  try {
    const currentUser = req.user;
    
    if (!currentUser) {
      const error = new Error("User Not Found !! Login Again");
      error.statusCode = 401;
      return next(error);
    }

    res.status(200).json({
      message: `Welcome Back ${currentUser.firstname}`,
      data: currentUser,
    });
  } catch (error) {
    next(error);
  }
};


export const registerUser = async (req, res, next) => {





  try {
    const { fullName, email, phonenumber, password } = req.body;

    if (!fullName || !email || !phonenumber || !password) {
      const error = new Error("All Fields Requeried");
      error.statusCode = 400;
      return next(error);
    }

    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser.status === "Active") {
      const error = new Error("Email pahle se Register Hai");
      error.statusCode = 400;
      return next(error);
    }




    const hashedpass = await bcrypt.hash(password, 10);
    const profilePic = `https://placehold.co/600x400?text=${fullName
      .charAt(0)
      .toUpperCase()}`;

    if (existingUser && existingUser.status === "Inactive") {
      existingUser.fullName = fullName;
      existingUser.password = hashedpass;
      existingUser.status = "Active";
      existingUser.photo = profilePic;
      existingUser.role = "User"
      await existingUser.save();

    }
    else {
      const newUser = await User.create({
        fullName,
        email,
        phonenumber,
        password: hashedpass,
        photo: profilePic,
      });
    }


    res.status(201).json({ message: "Registation Succecfull" });
  } catch (error) {
    next(error);
  }
};


export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const error = new Error("All Fields Required");
      error.statusCode = 409;
      return next(error);
    }

    const user = await User.findOne({ email });
    if (!user) {
      const error = new Error("User Not registered");
      error.statusCode = 408;
      return next(error);
    }

    const isVerified = await bcrypt.compare(password, user.password);
    
    if (!isVerified) {
      const error = new Error("Invalid Username or Password");
      error.statusCode = 401;
      return next(error);
    }

    gentoken(user._id, res);

    res.status(200).json({
      message: `WelcomeBack ${user.firstname} ${user.lastname}`,
      data: user,
    });
  } catch (error) {
   
  }
};
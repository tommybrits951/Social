const bcrypt = require("bcryptjs");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

function buildToken(user, exp, secret) {
  const payload = {
    _id: user._id,
    email: user.email,
  };
  const options = {
    expiresIn: exp,
  };
  return jwt.sign(payload, secret, options);
}

async function register(req, res) {
  try {
    const { email, password, firstName, lastName, postal, dob, bio, gender, phone } = req.body;
    if (!email || !password || !firstName || !lastName || !postal || !dob) {
      return res.status(400).json({ message: "All fields required" });
    }
    const duplicateEmail = await User.findOne({ email: email.trim() });
    if (duplicateEmail) {
      return res.status(400).json({ message: "Email already in use" });
    }
    const hashed = bcrypt.hashSync(password.trim(), 10);
    const result = await User.create({
      email: email.trim(),
      password: hashed,
      firstName:
        firstName.trim().charAt(0).toUpperCase() + firstName.trim().slice(1),
      lastName:
        lastName.trim().charAt(0).toUpperCase() + lastName.trim().slice(1),
      postal: postal.trim(),
      dob: new Date(dob),
      bio: bio || undefined,
    });
    if (result) {
      return res
        .status(201)
        .json({ message: `User ${result.fullName} registered` });
    }
  } catch (err) {
    return res.status(500).json({ message: "Problems registering user" });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    console.log(email, password)
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }
    const user = await User.findOne({ email });
    
    const verified = bcrypt.compareSync(password, user.password);
    console.log(verified)
    if (!verified || !user) {
      return res.status(401).json({ message: "Email or password incorrect" });
    }
    const refreshToken = buildToken(user, "1d", process.env.REFRESH);
    const accessToken = buildToken(user, "1h", process.env.ACCESS);

    res.cookie("jwt", refreshToken, {
      httpOnly: true,
      sameSite: "None",
      secure: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json(accessToken);
  } catch (err) {
    return res
      .status(500)
      .json({ message: err.message || "Problem logging in" });
  }
}

async function refresh(req, res) {
    try {
        const token = req.cookies.jwt
        const decoded = jwt.verify(token, process.env.REFRESH)
        if (!decoded) {
            return res.status(401).json({message: "Not authorized"})
        }
        const user = await User.findOne({email: decoded.email}).select("-password")
        const accessToken = buildToken(user, "1h", process.env.ACCESS)
        res.json({accessToken, user})
    } catch (err) {
        return res.status(500).json({message: "Session expired"})
    }
}

async function getUser(req, res) {
  try {
    const {id} = req.params;
    if (!id) {
      return res.status(400).json({message: "User id missing"})
    }
    
    const user = await User.findById(id)
      .select("-password")
      .populate("friends.user", "firstName lastName profilePhoto")
    if (!user) {
      return res.status(404).json({message: "User not found"})
    }

    // virtuals adds fullName, friendCount and age to the response
    res.status(200).json(user.toJSON({virtuals: true}))
  } catch (err) {
    return res.status(500).json({message: err.message || "Problem getting user."})
  }
}

module.exports = {
  register,
  login,
  refresh,
  getUser
};

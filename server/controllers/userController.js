const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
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

const cookieOptions = {
  httpOnly: true,
  sameSite: "None",
  secure: true,
};

const ownerOnlyFields = [
  "phone",
  "dob",
  "postal",
  "friendRequestsSent",
  "friendRequestsReceived",
  "privacy",
  "accountStatus",
  "emailVerified",
  "lastLogin",
  "lastActive",
  "theme",
];

function includesId(ids, id) {
  return ids.some(function (item) {
    return String(item) === String(id);
  });
}

function friendIds(user) {
  return (user?.friends || [])
    .filter(function (friend) {
      return friend.user;
    })
    .map(function (friend) {
      return String(friend.user._id || friend.user);
    });
}

function canView(setting, owner, viewer) {
  if (setting === "public") return true;
  if (!viewer || setting === "none") return false;
  const ownerFriends = friendIds(owner);
  const isFriend = ownerFriends.includes(String(viewer._id));
  if (setting === "friends") return isFriend;
  return (
    isFriend ||
    friendIds(viewer).some(function (id) {
      return ownerFriends.includes(id);
    })
  );
}

function hidePrivateData(profile, owner, viewer) {
  ownerOnlyFields.forEach(function (field) {
    delete profile[field];
  });
  if (!canView(owner.privacy.email, owner, viewer)) {
    delete profile.email;
  }
  if (!canView(owner.privacy.friends, owner, viewer)) {
    delete profile.friends;
    delete profile.friendCount;
  }
}

function removeInactiveFriends(profile) {
  profile.friends = (profile.friends || []).filter(function (friend) {
    return friend.user?.accountStatus === "active";
  });
  profile.friends.forEach(function (friend) {
    delete friend.user.accountStatus;
  });
  profile.friendCount = profile.friends.length;
}

function capitalize(value) {
  const trimmed = value.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

async function register(req, res) {
  try {
    const { email, password, firstName, lastName, postal, dob, bio, gender, phone } = req.body;
    if (!email || !password || !firstName || !lastName || !postal || !dob) {
      return res.status(400).json({ message: "All fields required" });
    }
    if (typeof password !== "string" || password.length < 6 || !password.trim()) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    const duplicateEmail = await User.findOne({ email: email.trim() });
    if (duplicateEmail) {
      return res.status(400).json({ message: "Email already in use" });
    }
    const hashed = bcrypt.hashSync(password, 10);
    const result = await User.create({
      email: email.trim(),
      password: hashed,
      firstName: capitalize(firstName),
      lastName: capitalize(lastName),
      postal: postal.trim(),
      dob: new Date(dob),
      bio: bio || undefined,
      gender: gender || undefined,
      phone: phone || undefined,
    });
    return res.status(201).json({ message: `User ${result.fullName} registered` });
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map(function (error) {
        return error.message;
      });
      return res.status(400).json({ message: messages.join(". ") });
    }
    console.log(err.message);
    return res.status(500).json({ message: "Problems registering user" });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }
    const user = await User.findOne({ email });

    const verified = user && bcrypt.compareSync(password, user.password);
    if (!verified) {
      return res.status(401).json({ message: "Email or password incorrect" });
    }
    if (user.accountStatus !== "active") {
      return res.status(403).json({ message: `Account is ${user.accountStatus}` });
    }
    const refreshToken = buildToken(user, "1d", process.env.REFRESH);
    const accessToken = buildToken(user, "1h", process.env.ACCESS);

    res.cookie("jwt", refreshToken, {
      ...cookieOptions,
      maxAge: 24 * 60 * 60 * 1000,
    });

    const profile = user.toJSON();
    delete profile.password;
    res.json({ accessToken, user: profile });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({ message: "Problem logging in" });
  }
}

async function refresh(req, res) {
  let decoded;
  try {
    decoded = jwt.verify(req.cookies.jwt, process.env.REFRESH);
  } catch {
    return res.status(401).json({ message: "Session expired" });
  }
  try {
    const user = await User.findOne({ email: decoded.email }).select("-password");
    if (!user || user.accountStatus !== "active") {
      res.clearCookie("jwt", cookieOptions);
      return res.status(403).json({ message: "Account is not active" });
    }
    const accessToken = buildToken(user, "1h", process.env.ACCESS);
    res.json({ accessToken, user });
  } catch (err) {
    return res.status(500).json({ message: "Problem refreshing session" });
  }
}

async function getUser(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = await User.findById(id)
      .select("-password")
      .populate("friends.user", "firstName lastName gender profilePhoto accountStatus");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const viewerId = req.user._id;
    const isOwner = user._id.equals(viewerId);
    const isHidden =
      user.accountStatus !== "active" || includesId(user.privacy.blockedUsers, viewerId);
    if (!isOwner && isHidden) {
      return res.status(404).json({ message: "User not found" });
    }

    const profile = user.toJSON({ virtuals: true });
    removeInactiveFriends(profile);
    if (!isOwner) {
      const viewer = await User.findById(viewerId).select("friends");
      hidePrivateData(profile, user, viewer);
    }
    res.status(200).json(profile);
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({ message: "Problem getting user" });
  }
}

module.exports = {
  register,
  login,
  refresh,
  getUser,
};

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const { Schema, Types } = mongoose;

const privacyOptions = ["none", "friends", "friends of friends", "public"]


const userSchema = new Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
    firstName: {
      type: String,
      trim: true,
      maxlength: 60,
      default: "",
    },

    lastName: {
      type: String,
      trim: true,
      maxlength: 60,
      default: "",
    },
    gender: {
      type: String,
      enum: ["male", "female", "prefer not to say"],
      default: "prefer not to say",
    },
    phone: {
      type: String,
      minLength: 10,
      maxLength: 13,
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 300,
      default: "",
    },
    profilePhoto: {
      type: String, // path or URL to the processed image
      default: "",
    },
    coverPhoto: {
      type: String,
      default: "",
    },
    postal: {
      type: String,
      minLength: 5,
      maxLength: 5,
      trim: true,
      required: true,
      match: /[0-9]*/,
    },
    dob: {
      type: Date,
      required: true,
    },
    friends: [
      {
        _id: false,
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        since: { type: Date, default: Date.now },
      },
    ],

    friendRequestsSent: [{ type: Schema.Types.ObjectId, ref: "User" }],
    friendRequestsReceived: [{ type: Schema.Types.ObjectId, ref: "User" }],
    privacy: {
      posts: {
        type: String,
        enum: privacyOptions,
        default: "public"
      },
      email: {
        type: String, 
        enum: privacyOptions,
        default: "friends"
      },
      friends: {
         type: String,
         enum: [...privacyOptions],
         default: "friends"
        },
      status: {
        type: String,
        enum: [...privacyOptions],
        default: "public"
      },
      acceptFriendRequests: {
        type: String,
        enum: [...privacyOptions],
        default: "public"
      },
      blockedUsers: [{type: Schema.Types.ObjectId, ref: "User"}]
    }
  },
  {
    timestamps: true,
    virtuals: true
  },
);

userSchema.virtual("friendCount").get(function () {
  return Array.isArray(this.friends) ? this.friends.length : undefined;
});
userSchema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.lastName}`;
});

userSchema.virtual("age").get(function () {
  if (!this.dob) return undefined; // dob isn't selected on populated friends
  const current = new Date();
  if (this.dob.getMonth() < current.getMonth()) {
    return current.getFullYear() - this.dob.getFullYear();
  }
  return current.getFullYear() - this.dob.getFullYear() - 1;
});

module.exports = mongoose.model("User", userSchema);

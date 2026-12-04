const mongoose = require("mongoose");

const { Schema } = mongoose;

const privacyOptions = ["none", "friends", "friends of friends", "public"];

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
      minLength: [10, "Phone number must be 10 to 13 digits"],
      maxLength: [13, "Phone number must be 10 to 13 digits"],
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 300,
      default: "",
    },
    profilePhoto: {
      type: String,
      default: "",
    },
    coverPhoto: {
      type: String,
      default: "",
    },
    postal: {
      type: String,
      minLength: [5, "Postal code must be 5 digits"],
      maxLength: [5, "Postal code must be 5 digits"],
      trim: true,
      required: true,
      match: [/^[0-9]{5}$/, "Postal code must be 5 digits"],
    },
    dob: {
      type: Date,
      required: true,
    },
    website: { type: String, trim: true, maxlength: 200, default: "" },
    socialLinks: {
      instagram: { type: String, trim: true, maxlength: 200, default: "" },
      x: { type: String, trim: true, maxlength: 200, default: "" },
      linkedin: { type: String, trim: true, maxlength: 200, default: "" },
      github: { type: String, trim: true, maxlength: 200, default: "" },
    },
    relationshipStatus: {
      type: String,
      enum: ["single", "in a relationship", "engaged", "married", "prefer not to say"],
      default: "prefer not to say",
    },
    languages: [{ type: String, trim: true, maxlength: 40 }],
    location: {
      city: { type: String, trim: true, maxlength: 100, default: "" },
      state: { type: String, trim: true, maxlength: 100, default: "" },
      country: { type: String, trim: true, maxlength: 100, default: "" },
    },
    hometown: { type: String, trim: true, maxlength: 100, default: "" },
    interests: [{ type: String, trim: true, maxlength: 50 }],
    hobbies: [{ type: String, trim: true, maxlength: 50 }],
    favorites: {
      music: [{ type: String, trim: true, maxlength: 100 }],
      movies: [{ type: String, trim: true, maxlength: 100 }],
      books: [{ type: String, trim: true, maxlength: 100 }],
    },
    accountStatus: {
      type: String,
      enum: ["active", "deactivated", "suspended"],
      default: "active",
    },
    emailVerified: { type: Boolean, default: false },
    lastLogin: { type: Date },
    lastActive: { type: Date },
    theme: {
      type: String,
      enum: ["light", "dark", "system"],
      default: "system",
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
        default: "public",
      },
      email: {
        type: String,
        enum: privacyOptions,
        default: "friends",
      },
      friends: {
        type: String,
        enum: privacyOptions,
        default: "friends",
      },
      status: {
        type: String,
        enum: privacyOptions,
        default: "public",
      },
      acceptFriendRequests: {
        type: String,
        enum: privacyOptions,
        default: "public",
      },
      blockedUsers: [{ type: Schema.Types.ObjectId, ref: "User" }],
    },
  },
  {
    timestamps: true,
  },
);

userSchema.virtual("friendCount").get(function () {
  return Array.isArray(this.friends) ? this.friends.length : undefined;
});
userSchema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.lastName}`;
});

userSchema.virtual("age").get(function () {
  if (!this.dob) return undefined;
  const current = new Date();
  const years = current.getUTCFullYear() - this.dob.getUTCFullYear();
  const months = current.getUTCMonth() - this.dob.getUTCMonth();
  const beforeBirthday =
    months < 0 || (months === 0 && current.getUTCDate() < this.dob.getUTCDate());
  return beforeBirthday ? years - 1 : years;
});

module.exports = mongoose.model("User", userSchema);

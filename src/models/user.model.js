import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      firstName: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        minlength: [2, "FirstName must be at least 2 characters long."],
        index: 1,
      },
      lastName: {
        type: String,
        trim: true,
        lowercase: true,
        index: 1,
      },
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      minlength: [150, "Email must be max 150 characters long."],
      unique: true,
    },

    password: {
      type: String,
      required: true,
      trim: true,
      minlength: [8, "Password must be at least 8 characters long."],
    },

    avatar: {
      type: String,
    },

    coverImage: {
      type: String,
    },

    refreshToken: {
      type: String,
      required: true,
    },
    refreshTokenExpiresAt: {
      type: Number,
    },
  },
  {
    timestamps: true,
  },
);

// password hasing before saving in database
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// password matches chceking
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

// generate access and refresh token
userSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    { _id: this._id, email: this.email },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY },
  );
};

userSchema.methods.generateRefreshToken = function () {
  return jwt.sign({ _id: this._id }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
  });
};

const User = mongoose.model("user", userSchema);
export default User;

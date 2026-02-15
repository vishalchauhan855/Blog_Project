const { Schema, model } = require("mongoose");
const { commonString } = require("../utils/common");

const userSchema = new Schema(
  {
    username: commonString,
    email: {
      ...commonString,
      unique: [true, "email is already exist"]
    },
    mobile: {
      ...commonString,
      unique: [true, "mobile no is already exist"]
    },
    password: commonString,
  },
  {
    timestamps: true,
  },
);

const User = model("User", userSchema);

module.exports = User;

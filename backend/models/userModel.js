import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
});

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    isVerified: { type: Boolean, default: false },
    image: { type: String, default: "profileIconMern.png" },
    phone: { type: String },
    gender: { type: String },
    addresses: [addressSchema],
    resetPasswordToken: { type: String },
    resetPasswordExpireAt: { type: Date },
    verificationToken: { type: String },
    verificationTokenExpireAt: { type: Date },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;

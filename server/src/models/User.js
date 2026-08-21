import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: false },
    googleId: { type: String, default: null },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    isEmailVerified: { type: Boolean, default: false },
    lastViewedChangelogDate: { type: Date, default: null },
  },
  {
    timestamps: true,
    collection: "users",
  }
);

// Mongoose pre-save hook (Async hooks do NOT use next())
userSchema.pre("save", async function () {
  // If the password wasn't modified or is empty (e.g. Google OAuth), exit early
  if (!this.isModified("password") || !this.password) {
    return;
  }

  // Hash the plain-text password
  this.password = await bcrypt.hash(this.password, 10);
});

// Instance method to compare password during login
userSchema.methods.comparePassword = async function (candidatePassword) {
  if (!this.password) return false;
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model("User", userSchema);
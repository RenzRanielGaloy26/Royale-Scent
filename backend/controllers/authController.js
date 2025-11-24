import userModel from "../models/userModel.js";
import { hashPassword, comparePassword } from "../helpers/auth.js";
import generateJWToken from "../utils/generateJWToken.js";
import generateVerificationToken from "../utils/generateVerificationToken.js";
import transport from "../middleware/sendMail.js";

// REGISTER
const generateToken1 = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    // Check if user already exists
    const userAlreadyExists = await userModel.findOne({ email });
    if (userAlreadyExists) {
      return res.json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // Hash password
    const passwordHashed = await hashPassword(password);
    const verificationToken = generateVerificationToken();

    const user = new userModel({
      name,
      email,
      password: passwordHashed,
      role: "user",
      verificationToken,
      verificationTokenExpireAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    });

    await user.save();

    await sendVerificationEmail(user.email, verificationToken);
    // Generate JWT and set cookie
    generateJWToken(res, user._id);

    return res.json({
      success: true,
      message: "Registration successful. A verification email has been sent.",
      user: {
        ...user._doc,
        password: undefined,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.json({
      success: false,
      message:
        "An unexpected error occurred during registration. Please try again later.",
    });
  }
};
// LOGIN
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "No account was found with this email.",
      });
    }

    // Check password
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.json({
        success: false,
        message: "The password you entered is incorrect. Please try again.",
      });
    }
    if (user.role === "admin") {
      return res.json({
        success: true,
        message: "The admin is login successful.",
        role: "admin",
        isVerified: user.isVerified, // can be false
        user: {
          ...user._doc,
          password: undefined, // remove password
        },
      });
    }

    // Check if email verified

    if (user.role === "user" && !user.isVerified) {
      const verificationToken = generateVerificationToken();
      user.verificationToken = verificationToken;
      await user.save();

      await sendVerificationEmail(user.email, verificationToken);

      return res.json({
        success: false,
        isVerified: false,
        message:
          "Your email is not yet verified. A new verification code has been sent.",
      });
    }

    // Generate token
    generateJWToken(res, user._id);
    const token = generateToken1(user._id, user.role);
    return res.json({
      success: true,
      token,
      message: "Login successful.",
      user: {
        ...user._doc,
        password: undefined,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.json({
      success: false,
      message: "An error occurred during login. Please try again later.",
    });
  }
};
// FORGOT PASSWORD
export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({
        success: false,
        message: "No account was found with this email.",
      });
    }

    const resetPasswordToken = generateVerificationToken();
    const resetPasswordExpireAt = Date.now() + 60 * 60 * 1000;
    user.resetPasswordToken = resetPasswordToken;
    user.resetPasswordExpireAt = resetPasswordExpireAt; // valid for 1 hour

    await sendVerificationForgotPassword(user.email, resetPasswordToken);

    await user.save();
    return res.json({
      success: true,
      message: "A password reset code has been sent to your email.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return res.json({
      success: false,
      message: "An error occurred. Please try again later.",
    });
  }
};
// VERIFY FORGOT PASSWORD
export const verifyForgotPassword = async (req, res) => {
  const { code } = req.body;
  try {
    const user = await userModel.findOne({
      resetPasswordToken: code,
      resetPasswordExpireAt: { $gt: Date.now() },
    });
    if (!user) {
      return res.json({
        success: false,
        message: "The verification code is invalid or has expired.",
      });
    }

    await user.save();
    return res.json({
      success: true,
      message: "Verification successful. You may now create a new password.",
    });
  } catch (error) {
    console.error("Verify forgot password error:", error);
    return res.json({
      success: false,
      message: "An error occurred. Please try again later.",
    });
  }
};
// RESET PASSWORD
export const resetPassword = async (req, res) => {
  const { code, password } = req.body;
  try {
    const user = await userModel.findOne({
      resetPasswordToken: code,
      resetPasswordExpireAt: { $gt: Date.now() },
    });
    if (!user) {
      return res.json({
        success: false,
        message: "The verification code is invalid or has expired.",
      });
    }

    user.password = await hashPassword(password);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpireAt = undefined;
    await user.save();

    return res.json({
      success: true,
      message: "Your password has been reset successfully.",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    return res.json({
      success: false,
      message: "An error occurred. Please try again later.",
    });
  }
};
// LOGOUT
export const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.json({ success: true, message: "You have been logged out." });
  } catch (error) {
    return res.json({
      success: false,
      message: "Unable to process your request. Please try again.",
    });
  }
};
// VERIFY EMAIL
export const verifyEmail = async (req, res) => {
  const { code } = req.body;
  try {
    if (!code) {
      return res.json({
        success: false,
        message: "A verification code is required.",
      });
    }
    const user = await userModel.findOne({
      verificationToken: code,
      verificationTokenExpireAt: { $gt: Date.now() },
    });
    if (!user) {
      return res.json({
        success: false,
        message: "The verification code is invalid or has expired.",
      });
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpireAt = undefined;
    await user.save();
    return res.json({
      success: true,
      message: "Your email address has been verified.",
    });
  } catch (error) {
    console.error("Email Verification Error:", error);
    return res.json({
      success: false,
      message:
        "An error occurred while verifying your email. Please try again.",
    });
  }
};
// RESEND VERIFICATION EMAIL
export const resendVerificationEmail = async (req, res) => {
  const { email } = req.body;

  try {
    if (!email) {
      return res.json({
        success: false,
        message: "Please provide an email address.",
      });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({
        success: false,
        message: "No account was found with this email.",
      });
    }
    if (user.isVerified) {
      return res.json({
        success: false,
        message: "This account has already been verified.",
      });
    }
    // Generate new token
    const verificationToken = generateVerificationToken();
    user.verificationToken = verificationToken;
    user.verificationTokenExpireAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
    await user.save();

    // Reuse the same email function
    await sendVerificationEmail(user.email, verificationToken);

    return res.json({
      success: true,
      message: "A new verification code has been sent to your email.",
    });
  } catch (error) {
    console.error("Resend Verification Error:", error);
    return res.json({
      success: false,
      message: "An error occurred. Please try again later.",
    });
  }
};
// RESEND FORGOT PASSWORD CODE
export const resendVerificationForgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    if (!email) {
      return res.json({
        success: false,
        message: "Please provide an email address.",
      });
    }

    const user = await userModel.findOne({ email });
    if (!user)
      return res.json({
        success: false,
        message: "No account was found with this email.",
      });

    // Generate new reset token
    const resetToken = generateVerificationToken();
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpireAt = Date.now() + 60 * 60 * 1000; // 1 hour
    await user.save();

    // Reuse the same email function
    await sendVerificationForgotPassword(user.email, resetToken);

    return res.json({
      success: true,
      message: "A new verification code has been sent to your email.",
    });
  } catch (error) {
    console.error("Resend reset verification error:", error);
    return res.json({
      success: false,
      message: "An error occurred. Please try again later.",
    });
  }
};
// SEND VERIFICATION FOR EMAIL
const sendVerificationEmail = async (email, code) => {
  await transport.sendMail({
    from: `"Royale Scent" <${process.env.SMTP_MAIL}>`,
    to: email,
    subject: "Verify Your Royale Scent Account",
    html: `
      <div style="font-family: 'Arial', sans-serif; padding: 0; margin: 0; background-color: #f9f9f9; color: #333;">
        <table role="presentation" style="width: 100%; background-color: #fff; padding: 20px; text-align: center;">
          <tr>
            <td style="padding: 20px 0;">
              <img src="cid:logo_cid" alt="Royale Scent Logo" style="width: 120px;" />
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 0;">
              <h2 style="font-size: 24px; color: #333;">Hello, Welcome to Royale Scent!</h2>
              <p style="font-size: 16px; color: #666;">Thank you for registering with us. Please use the code below to verify your account and enjoy a luxurious shopping experience.</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 0;">
              <h1 style="font-size: 36px; letter-spacing: 2px; color: #1E1C36; font-weight: bold;">${code}</h1>
              <p style="font-size: 16px; color: #666;">This verification code is valid for <strong>24 hours</strong> only. After that, you'll need to request a new code.</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 0;">
              <p style="font-size: 14px; color: #666;">Thank you for choosing Royale Scent. We look forward to serving you!</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 0;">
              <p style="font-size: 14px; color: #666;">Please reply to this email if you have any questions.</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 0; text-align: center; color: #1E1C36;">
              <p style="font-size: 14px;">Thank you for choosing Royale Scent, where elegance meets fragrance.</p>
            </td>
          </tr>
        </table>
      </div>
    `,
    attachments: [
      {
        filename: "royal-scent-logo.png",
        path: "./public/royal-scent-logo.png",
        cid: "logo_cid",
      },
    ],
  });
};
// SEND VERIFICATION FOR FORGOT PASSWORD
const sendVerificationForgotPassword = async (email, code) => {
  await transport.sendMail({
    from: `"Royale Scent" <${process.env.SMTP_MAIL}>`,
    to: email,
    subject: "Reset Your Royale Scent Password",
    html: `
      <div style="font-family: 'Arial', sans-serif; padding: 0; margin: 0; background-color: #f9f9f9; color: #333;">
        <table role="presentation" style="width: 100%; background-color: #fff; padding: 20px; text-align: center;">
          <tr>
            <td style="padding: 20px 0;">
              <img src="cid:logo_cid" alt="Royale Scent Logo" style="width: 120px;" />
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 0;">
              <h2 style="font-size: 24px; color: #333;">Hello from Royale Scent!</h2>
              <p style="font-size: 16px; color: #666;">
                We received a request to reset your password. Use the code below to securely set a new password for your account.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 0;">
              <h1 style="font-size: 36px; letter-spacing: 2px; color: #1E1C36; font-weight: bold;">${code}</h1>
              <p style="font-size: 16px; color: #666;">
                This code is valid for <strong>1 hour</strong>. After that, you'll need to request a new code.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 0;">
              <p style="font-size: 14px; color: #666;">
                If you didn't request a password reset, please ignore this email or contact our support team.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 0; text-align: center; color: #1E1C36;">
              <p style="font-size: 14px;">Royale Scent — Where elegance meets fragrance.</p>
            </td>
          </tr>
        </table>
      </div>
    `,
    attachments: [
      {
        filename: "royal-scent-logo.png",
        path: "./public/royal-scent-logo.png",
        cid: "logo_cid",
      },
    ],
  });
};
import User from "../models/userModel.js";

// GET /api/auth/me
export const me = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

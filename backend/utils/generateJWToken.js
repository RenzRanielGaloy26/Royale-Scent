import jwt from "jsonwebtoken";

const generateJWToken = (res, id) => {
  const token = jwt.sign({ id }, process.env.JWT_SECRET, { 
    expiresIn: "7d" 
  });

  res.cookie('token', token, {
    httpOnly: true, // cookie cannot be accessed by clent side scripts
    secure: process.env.NODE_ENV === 'production', // cookie will only be set on https
    sameSite: 'strict', // cookie will only be set on the same sites
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
  return token
};

export default generateJWToken;

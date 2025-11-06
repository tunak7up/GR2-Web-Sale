const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const dotenv = require('dotenv');
dotenv.config();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// Đăng ký người dùng mới
exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body; // Dùng 'name' thay vì 'fullname'

  try {
    const userExists = await User.findByEmail(email);
    if (userExists) {
      return res.status(400).json({ success: false, message: 'Email đã được sử dụng' });
    }

    const userId = await User.create(req.body);
    const user = await User.findById(userId); // Lấy thông tin user vừa tạo

    res.status(201).json({
      success: true,
      message: 'Đăng ký thành công',
      data: {
        id: user.id,
        name: user.name, // Dùng 'name'
        email: user.email,
        role: user.role,
        token: generateToken(user.id),
      }
    });

  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({ success: false, message: 'Lỗi khi đăng ký tài khoản' });
  }
};

// Đăng nhập
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findByEmail(email);

    // Lưu ý: `user.password` chứa hash, `user.role_name` chứa vai trò
    if (user && (await User.matchPassword(password, user.password))) {
      res.json({
        success: true,
        message: 'Đăng nhập thành công',
        data: {
          id: user.id,
          name: user.name, // Dùng 'name'
          email: user.email,
          role: user.role_name, // Lấy vai trò từ userModel
          token: generateToken(user.id),
        }
      });
    } else {
      res.status(401).json({ success: false, message: 'Email hoặc mật khẩu không chính xác' });
    }
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ success: false, message: 'Lỗi khi đăng nhập' });
  }
};
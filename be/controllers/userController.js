const { User, Role } = require('../models');
const crypto = require('crypto');

// Lấy tất cả người dùng
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      where: { deleted: 0 },
      include: [{
        model: Role,
        as: 'roles',
        attributes: ['id', 'name', 'description'],
        through: { attributes: [] }
      }],
      attributes: { exclude: ['password'] }
    });
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Lấy người dùng theo ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findOne({
      where: { id: req.params.id, deleted: 0 },
      include: [{
        model: Role,
        as: 'roles',
        attributes: ['id', 'name', 'description'],
        through: { attributes: [] }
      }],
      attributes: { exclude: ['password'] }
    });
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    }
    
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Tạo người dùng mới
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    
    // Hash mật khẩu bằng MD5 (giống database)
    const hashedPassword = crypto.createHash('md5').update(password).digest('hex');
    
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      deleted: 0,
      enabled: true,
      created_at: new Date(),
      updated_at: new Date()
    });
    
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Cập nhật người dùng
exports.updateUser = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    
    const user = await User.findOne({ where: { id: req.params.id, deleted: 0 } });
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    }
    
    await user.update({
      name,
      email,
      phone,
      address,
      updated_at: new Date()
    });
    
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Xóa mềm người dùng
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findOne({ where: { id: req.params.id, deleted: 0 } });
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    }
    
    await user.update({ deleted: 1, updated_at: new Date() });
    
    res.json({ success: true, message: 'Xóa người dùng thành công' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
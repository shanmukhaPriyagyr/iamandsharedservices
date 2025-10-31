const jwt = require('jsonwebtoken');
const { StaffRole } = require('../models');

const authenticateJWT = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(403).json({ message: 'Token is required' });
  }

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    const staffRoles = await StaffRole.findAll({
      where: { staff_id: user.id },
      attributes: ['role_id'],
    });

    const roleIds = staffRoles.map((role) => role.role_id);
    req.user = { ...user, role_ids: roleIds }; // Add role_ids to user

    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token', error: err.message });
  }
};

module.exports = authenticateJWT;

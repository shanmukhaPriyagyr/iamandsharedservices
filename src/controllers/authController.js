const { Staff, StaffRole } = require('../models'); // Adjust path as needed
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { default: axios } = require('axios');
require('dotenv').config();


exports.login = async (req, res) => {
  const { email, password } = req.body;

  // Input validation
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    // Check if the staff exists
    const staff = await Staff.findOne({ where: { email } });
    if (!staff) {
      return res.status(404).json({ message: 'Invalid email or password' }); // Generalized message
    }
    let requesterIp =
      req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
      req.connection.remoteAddress ||
      req.socket.remoteAddress ||
      (req.connection.socket ? req.connection.socket.remoteAddress : null);

    // Clean IPv6-mapped IPv4 format (e.g., ::ffff:192.168.1.52 → 192.168.1.52)
    if (requesterIp?.startsWith('::ffff:')) {
      requesterIp = requesterIp.replace('::ffff:', '');
    }

    let data = JSON.stringify({
      "hospitalId": staff.hospital_id,
      requesterIp: requesterIp
    });

    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: `${process.env.LICENSE_ENDPOINT}/users/api/validate`,
      headers: {
        'Content-Type': 'application/json'
      },
      data: data
    };

    axios.request(config)
      .then(async (response) => {
        if (response.data.success == true) {
          // Compare passwords
          const isPasswordValid = await bcrypt.compare(password, staff.password);
          if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid email or password' }); // Generalized message
          }

          // Fetch staff roles
          const staffRoles = await StaffRole.findAll({
            where: { staff_id: staff.id },
            attributes: ['role_id'],
          });

          // console.log("Staff Roles Retrieved:", staffRoles); // Debug the roles

          // Extract role IDs
          const roleIds = staffRoles.length > 0 ? staffRoles.map((role) => role.role_id) : [];
          // console.log("Extracted Role IDs:", roleIds);

          // Ensure roleIds is an array
          if (!Array.isArray(roleIds)) {
            throw new Error("roleIds must be an array");
          }

          // Generate JWT token
          const token = jwt.sign(
            {
              id: staff.id,
              email: staff.email,
              role_ids: roleIds, // Include role IDs in token
            },
            process.env.JWT_SECRET || 'defaultsecret', // Fallback for dev
            { expiresIn: process.env.JWT_EXPIRES_IN || '1h' } // Expiration
          );

          // Successful response
          res.status(200).json({
            message: 'Login successful',
            token,
          });
        } else {
          res.status(500).json({ message: 'Licence Error', error: response.data.error });
        }
      })
      .catch((error) => {
        if (error.response && error.response.status === 403) {
          console.error('Caught 403 Forbidden Error:', error.response.data);
          // handle 403 specifically
          res.status(error.response.status).json({ message: 'Licence Error', error: error.response.data.error });
        } else {
          console.error('Other error:', error);
          // handle other errors
          res.status(error.response.status).json({ message: 'Licence Error', error: error });
        }
      });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

exports.staffByMobileNumber = async (req, res) => {
  try {
    const { mobileNo } = req.body;
    const staff = await Staff.findOne({ where: { phone: mobileNo } });
    if (!staff) {
      return res.status(200).json({ status: false, message: 'Mobile Number Not Exists!!' });
    }
    // const staffRoles = await StaffRole.findAll({
    //   where: { staff_id: staff.id },
    //   attributes: ['role_id'],
    // });
    // const roleIds = staffRoles.length > 0 ? staffRoles.map((role) => role.role_id) : [];
    // if (!Array.isArray(roleIds)) {
    //   throw new Error("roleIds must be an array");
    // }
    // const token = jwt.sign(
    //   {
    //     id: staff.id,
    //     email: staff.email,
    //     role_ids: roleIds,
    //   },
    //   process.env.JWT_SECRET || 'defaultsecret',
    //   { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    // );
    res.status(200).json({
      success: true,
      data: staff
    });
  } catch (error) {
    res.status(200).json({ success: false, message: 'Internal server error', error: error.message });
  }
};

exports.generateToken = async (req, res) => {
  try {
    const { mobileNo } = req.body;
    const staff = await Staff.findOne({ where: { phone: mobileNo } });
    if (!staff) {
      return res.status(200).json({ status: false, message: 'Mobile Number Not Exists!!' });
    }
    const staffRoles = await StaffRole.findAll({
      where: { staff_id: staff.id },
      attributes: ['role_id'],
    });
    const roleIds = staffRoles.length > 0 ? staffRoles.map((role) => role.role_id) : [];
    if (!Array.isArray(roleIds)) {
      throw new Error("roleIds must be an array");
    }
    const token = jwt.sign(
      {
        id: staff.id,
        email: staff.email,
        role_ids: roleIds,
      },
      process.env.JWT_SECRET || 'defaultsecret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );
    res.status(200).json({
      success: true,
      data: staff,
      token
    });
  } catch (error) {
    res.status(200).json({ success: false, message: 'Internal server error', error: error.message });
  }
}
const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

module.exports = (sequelize) => {
  const Staff = sequelize.define(
    'Staff',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      employee_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      hospital_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'hospitals', // Referencing table name
          key: 'id',
        },
      },
      unit_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'hospital_locations', // Referencing the HospitalLocation table
          key: 'id',
        },
      },
      employee_type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      // department_id: {
      //   type: DataTypes.INTEGER,
      //   allowNull: false,
      // },
      role_id: { // Foreign key for Role
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'roles',
          key: 'id',
        },
      },
      designation_id: { // Foreign key for StaffDesignation
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'staff_designations',
          key: 'id',
        },
      },
      department_id: { // Foreign key for Department
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'departments',
          key: 'id',
        },
      },
      specialization_id: { // Foreign key for Department
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'specialization',
          key: 'id',
        },
      },
      salutation: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      // specialization: {
      //   type: DataTypes.STRING,
      //   allowNull: false,
      // },
      first_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      middle_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      last_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      gender: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      blood_group: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      date_of_birth: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      marital_status: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      date_of_joining: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      emergency_contact: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      national_identification: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      identification_number: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      cur_street: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      cur_city: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      cur_state: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      cur_pincode: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      per_street: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      per_city: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      per_state: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      per_pincode: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      qualification: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      work_exp: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      overtime_allowed: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      working_on_holidays: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      user_id: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      upload_photo: {
        type: DataTypes.BLOB,
        allowNull: true,
      },
      notes: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      doctor_registration_no: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      doctor_fee: {
        type: DataTypes.STRING,
        allowNull: true,
        // field: 'doctor_fee/nurse_fee',
      },
      createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'staffs',
      timestamps: true,
    }
  );

  // Define associations
  Staff.associate = (models) => {
    Staff.belongsTo(models.Role, {
      foreignKey: 'role_id',
      as: 'role',
    });
    Staff.belongsTo(models.Specialization, {
      foreignKey: 'specialization_id',
      as: 'specialization',
    });
    Staff.belongsTo(models.StaffDesignation, {
      foreignKey: 'designation_id',
      as: 'staffdesignations',
    });

    Staff.belongsTo(models.Department, {
      foreignKey: 'department_id',
      as: 'department',
    });
    Staff.belongsTo(models.Hospital, {
      foreignKey: 'hospital_id',
      as: 'hospital',
    });
    Staff.belongsTo(models.HospitalLocation, {
      foreignKey: 'unit_id',
      as: 'hospitalLocation',
    });
    Staff.hasMany(models.StaffInfectionList, {
      foreignKey: 'staff_id',
      as: 'staffinfectionlist',
    });
  };

  // Hash password before creating a new record
  Staff.beforeCreate(async (staff) => {
    if (staff.password) {
      const salt = await bcrypt.genSalt(10);
      staff.password = await bcrypt.hash(staff.password, salt);
    }
  });

  // Hash password before updating the record if it was changed
  Staff.beforeUpdate(async (staff) => {
    if (staff.changed('password') && staff.password) {
      const salt = await bcrypt.genSalt(10);
      staff.password = await bcrypt.hash(staff.password, salt);
    }
  });

  return Staff;
};









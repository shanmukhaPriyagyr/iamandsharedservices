const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const StaffRole = sequelize.define(
    'StaffRole',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      role_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      staff_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'staff_roles',
      timestamps: false, // Disable automatic `createdAt` and `updatedAt`
      indexes: [
        {
          unique: true,
          fields: ['role_id', 'staff_id'], // Ensure the combination of role_id and staff_id is unique
        },
      ],
    }
  );

  StaffRole.associate = (models) => {
    StaffRole.belongsTo(models.Role, { foreignKey: 'role_id', as: 'role' });
    StaffRole.belongsTo(models.Staff, { foreignKey: 'staff_id', as: 'staff' });
  };

  return StaffRole;
};

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const StaffPermission = sequelize.define(
    'StaffPermission',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      staff_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'staffs', // Reference table name directly to avoid circular dependencies
          key: 'id',
        },
      },
      entityType: {
        type: DataTypes.ENUM('modules', 'submodules', 'screens', 'menus', 'submenus'),
        allowNull: false,
      },
      entityId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      addPermission: {
        type: DataTypes.BOOLEAN,
        allowNull: true, // NULL = inherit permissions
      },
      viewPermission: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      editPermission: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      deletePermission: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
    },
    {
      tableName: 'staff_permissions',
      timestamps: true,
      indexes: [
        {
          unique: true,
          fields: ['staff_id', 'entityType', 'entityId'], // Prevent duplicates
        },
      ],
    }
  );

  // Define associations
  StaffPermission.associate = (models) => {
    StaffPermission.belongsTo(models.Staff, {
      foreignKey: 'staff_id',
      as: 'staff',
    });
  };

  // Hook to validate `entityId` existence
  StaffPermission.addHook('beforeCreate', async (staffPermission, options) => {
    await validateEntity(staffPermission, sequelize.models);
  });

  StaffPermission.addHook('beforeUpdate', async (staffPermission, options) => {
    await validateEntity(staffPermission, sequelize.models);
  });

  return StaffPermission;
};

// Helper function to validate `entityId`
const validateEntity = async (staffPermission, models) => {
  const tableToModelMapping = {
    modules: models.Module,
    submodules: models.SubModule,
    screens: models.Screen,
    menus: models.Menu,
    submenus: models.SubMenu,
  };

  const Model = tableToModelMapping[staffPermission.entityType];
  if (!Model) {
    throw new Error(`Invalid entityType: ${staffPermission.entityType}`);
  }

  const entity = await Model.findByPk(staffPermission.entityId);
  if (!entity) {
    throw new Error(
      `Invalid entityId: ${staffPermission.entityId} for entityType: ${staffPermission.entityType}`
    );
  }
};

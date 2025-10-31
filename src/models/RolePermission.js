const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const RolePermission = sequelize.define(
    'RolePermission',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      role_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'roles', // Reference table name directly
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
        defaultValue: false,
      },
      viewPermission: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      editPermission: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      deletePermission: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      tableName: 'role_permissions',
      timestamps: true,
      indexes: [
        {
          unique: true,
          fields: ['role_id', 'entityType', 'entityId'],
        },
      ],
    }
  );

  // Define associations
  RolePermission.associate = (models) => {
    RolePermission.belongsTo(models.Role, {
      foreignKey: 'role_id',
      as: 'role',
    });

    RolePermission.belongsTo(models.Module, {
      foreignKey: 'entityId',
      constraints: false,
      as: 'module',
    });

    RolePermission.belongsTo(models.SubModule, {
      foreignKey: 'entityId',
      constraints: false,
      as: 'subModule',
    });

    RolePermission.belongsTo(models.Screen, {
      foreignKey: 'entityId',
      constraints: false,
      as: 'screen',
    });

    RolePermission.belongsTo(models.Menu, {
      foreignKey: 'entityId',
      constraints: false,
      as: 'menu',
    });

    RolePermission.belongsTo(models.SubMenu, {
      foreignKey: 'entityId',
      constraints: false,
      as: 'subMenu',
    });
  };

  // Hooks to validate `entityId` existence
  RolePermission.addHook('beforeCreate', async (rolePermission) => {
    await validateEntity(rolePermission, sequelize.models);
  });

  RolePermission.addHook('beforeUpdate', async (rolePermission) => {
    await validateEntity(rolePermission, sequelize.models);
  });

  return RolePermission;
};

// Helper function to validate `entityId`
const validateEntity = async (rolePermission, models) => {
  const tableToModelMapping = {
    modules: models.Module,
    submodules: models.SubModule,
    screens: models.Screen,
    menus: models.Menu,
    submenus: models.SubMenu,
  };

  const Model = tableToModelMapping[rolePermission.entityType];
  if (!Model) {
    throw new Error(`Invalid entityType: ${rolePermission.entityType}`);
  }

  const entity = await Model.findByPk(rolePermission.entityId);
  if (!entity) {
    throw new Error(
      `Invalid entityId: ${rolePermission.entityId} for entityType: ${rolePermission.entityType}`
    );
  }
};

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Menu = sequelize.define(
    'Menu',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      module_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'modules', // Reference table name to avoid circular dependency
          key: 'id',
        },
      },
      submodule_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'submodules', // Reference table name
          key: 'id',
        },
      },
      screen_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'screens', // Reference table name
          key: 'id',
        },
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      slug: {
        type: DataTypes.STRING,
        unique: true, // Ensure slug is unique across the table
      },
      path: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      display_order: {
        type: DataTypes.INTEGER,
        allowNull: true,
      }
    },
    {
      tableName: 'menus',
      timestamps: true, // Adds createdAt and updatedAt columns
      indexes: [
        {
          unique: true,
          fields: ['module_id', 'submodule_id', 'screen_id', 'slug'], // Composite unique constraint
        },
      ],
      hooks: {
        beforeCreate: (menu) => {
          if (menu.name) {
            menu.slug = menu.name
              .toLowerCase()
              .replace(/\s+/g, '_') // Replace spaces with underscores
              .replace(/[^\w_]/g, ''); // Remove special characters
          }
        },
        beforeUpdate: (menu) => {
          if (menu.changed('name')) {
            menu.slug = menu.name
              .toLowerCase()
              .replace(/\s+/g, '_') // Replace spaces with underscores
              .replace(/[^\w_]/g, ''); // Remove special characters
          }
        },
      },
    }
  );

  // Define associations in an `associate` method
  Menu.associate = (models) => {
    Menu.belongsTo(models.Module, {
      foreignKey: 'module_id',
      as: 'module',
    });
    Menu.belongsTo(models.SubModule, {
      foreignKey: 'submodule_id',
      as: 'subModule',
    });
    Menu.belongsTo(models.Screen, {
      foreignKey: 'screen_id',
      as: 'screen',
    });
    Menu.hasMany(models.SubMenu, {
      foreignKey: 'menu_id',
      as: 'subMenus',
    });
    Menu.hasMany(models.RolePermission, {
      foreignKey: 'entityId',
      constraints: false,
      as: 'rolePermissions',
    });
  };

  return Menu;
};

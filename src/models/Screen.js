const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Screen = sequelize.define(
    'Screen',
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
          model: 'modules', // Reference table name directly to avoid circular dependencies
          key: 'id',
        },
      },
      submodule_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'submodules', // Reference table name directly
          key: 'id',
        },
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      slug: {
        type: DataTypes.STRING,
      },
      description: {
        type: DataTypes.TEXT,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: 'screens',
      timestamps: true, // Automatically adds createdAt and updatedAt columns
      indexes: [
        {
          unique: true,
          fields: ['module_id', 'submodule_id', 'slug'], // Composite unique constraint
          name: 'unique_slug_combination',
        },
      ],
      hooks: {
        beforeCreate: (screen) => {
          if (screen.name) {
            screen.slug = screen.name
              .toLowerCase()
              .replace(/\s+/g, '_') // Replace spaces with underscores
              .replace(/[^\w_]/g, ''); // Remove special characters
          }
        },
        beforeUpdate: (screen) => {
          if (screen.changed('name')) {
            screen.slug = screen.name
              .toLowerCase()
              .replace(/\s+/g, '_') // Replace spaces with underscores
              .replace(/[^\w_]/g, ''); // Remove special characters
          }
        },
      },
    }
  );

  // Define associations in an `associate` method
  Screen.associate = (models) => {
    Screen.belongsTo(models.Module, {
      foreignKey: 'module_id',
      as: 'module',
    });
    Screen.belongsTo(models.SubModule, {
      foreignKey: 'submodule_id',
      as: 'submodule',
    });
    Screen.hasMany(models.Menu, {
      foreignKey: 'screen_id',
      as: 'menus',
    });
    Screen.hasMany(models.RolePermission, {
      foreignKey: 'entityId',
      constraints: false,
      as: 'rolePermissions',
    });
  };

  return Screen;
};

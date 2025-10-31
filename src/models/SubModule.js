module.exports = (sequelize, DataTypes) => {
  const SubModule = sequelize.define(
    'SubModule',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      module_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'modules', // Reference the 'modules' table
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
      tableName: 'submodules',
      timestamps: true, // Adds createdAt and updatedAt columns
      indexes: [
        {
          unique: true,
          fields: ['module_id', 'slug'], // Composite unique constraint
          name: 'unique_slug_per_module',
        },
      ],
      hooks: {
        beforeCreate: (submodule) => {
          if (submodule.name) {
            submodule.slug = submodule.name
              .toLowerCase()
              .replace(/\s+/g, '_') // Replace spaces with underscores
              .replace(/[^\w_]/g, ''); // Remove special characters
          }
        },
        beforeUpdate: (submodule) => {
          if (submodule.changed('name')) {
            submodule.slug = submodule.name
              .toLowerCase()
              .replace(/\s+/g, '_') // Replace spaces with underscores
              .replace(/[^\w_]/g, ''); // Remove special characters
          }
        },
      },
    }
  );

  SubModule.associate = (models) => {
    SubModule.belongsTo(models.Module, {
      foreignKey: 'module_id',
      as: 'module',
    });
    SubModule.hasMany(models.Screen, {
      foreignKey: 'submodule_id',
      as: 'screens',
    });
    SubModule.hasMany(models.RolePermission, {
      foreignKey: 'entityId',
      constraints: false,
      as: 'rolePermissions',
    });
  };

  return SubModule;
};
